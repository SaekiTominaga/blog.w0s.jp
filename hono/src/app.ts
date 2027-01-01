import fs from 'node:fs';
import path from 'node:path';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { env } from '@w0s/env-value-type';
import { escape } from '@w0s/html-escape';
import { Hono } from 'hono';
import { compress } from 'hono/compress';
import { HTTPException } from 'hono/http-exception';
import ipRangeCheck from 'ip-range-check';
import maxmind, { type CountryResponse } from 'maxmind';
import type { Logger } from 'winston';
import type { Problem } from '../../@types/api.d.ts';
import config from './config/hono.ts';
import { adminApp } from './controller/admin.ts';
import { clearApp as apiClearApp } from './controller/api/clear.ts';
import { entriesSummaryApp as apiEntriesSummaryApp } from './controller/api/entriesSummary.ts';
import { mediaUploadApp as apiMediaUploadApp } from './controller/api/mediaUpload.ts';
import { previewApp as apiPreviewApp } from './controller/api/preview.ts';
import { categoryApp } from './controller/category.ts';
import { entryApp } from './controller/entry.ts';
import { listApp, topApp } from './controller/list.ts';
import loggerBase from './logger.ts';
import { basicAuth } from './util/auth.ts';
import { getCsp as cspHeader, parseXForwardedFor, getReportingEndpoints as reportingEndpointsHeader } from './util/httpHeader.ts';
import { isApi } from './util/request.ts';

interface Variables {
	logger: Logger;
}

const app = new Hono<{ Variables: Variables }>();

/* Logger */
app.use(async (context, next) => {
	const { req } = context;

	context.set('logger', loggerBase.child({ label: req.path }));

	await next();
});

/* Access control */
app.use(async (context, next) => {
	const { req } = context;

	const referrer = req.header('Referer');
	const userAgent = req.header('User-agent');
	const forwarded = req.header('X-Forwarded-For');

	const ipAddress = parseXForwardedFor(forwarded)?.pop();

	/* IP アドレス */
	if (ipAddress !== undefined) {
		if (ipRangeCheck(ipAddress, env('ACCESS_IPS', 'string[]', { separator: '\n' }))) {
			throw new HTTPException(403, { message: `Disallowed IP address: ${ipAddress}` });
		}

		/* 接続地域 */
		if (
			req.path.startsWith('/category/') &&
			referrer === undefined &&
			userAgent !== undefined &&
			env('ACCESS_UAS_CATEGORY_CHINA', 'string[]', { separator: '\n' }).some((ignore) => ignore !== '' && new RegExp(ignore, 'u').test(userAgent))
		) {
			const lookup = await maxmind.open<CountryResponse>(`${env('ROOT')}/${env('DB_DIR')}/${env('GEOLITE2_COUNTRY')}`);
			const result = lookup.get(ipAddress);

			if (result?.country?.iso_code === 'CN') {
				throw new HTTPException(403, { message: `Disallowed IP address: ${ipAddress} (${result.country.names.en})` });
			}
		}
	}

	/* リファラー */
	if (referrer !== undefined) {
		if (!URL.canParse(referrer)) {
			throw new HTTPException(400, { message: `Invalid \`Referer\` header: ${referrer}` });
		}

		if (env('ACCESS_REFERRER_ORIGINS', 'string[]', { separator: '\n' }).includes(new URL(referrer).origin)) {
			throw new HTTPException(403, { message: `Disallowed \`Referer\` header: ${referrer}` });
		}
	}

	/* UA 文字列 */
	if (userAgent !== undefined) {
		if (env('ACCESS_UAS', 'string[]', { separator: '\n' }).some((ignore) => ignore !== '' && new RegExp(ignore, 'u').test(userAgent))) {
			throw new HTTPException(403, { message: `Disallowed \`User-agent\` header: ${userAgent}` });
		}
	}

	await next();
});

/* Redirect */
config.redirect.forEach(({ from, to }) => {
	if (!to.startsWith('/') && !URL.canParse(to)) {
		throw new Error(`The path of the redirect destination must begin with a URL or U+002F (slash): ${to}`);
	}

	app.get(from, (context) => {
		const { req } = context;
		const logger = context.get('logger');

		let redirectPath = to;
		Object.entries(req.param()).forEach(([, paramValue], index) => {
			if (typeof paramValue !== 'string') {
				throw new TypeError('Parameter value is not of type `string`');
			}
			redirectPath = redirectPath.replace(`$${String(index + 1)}`, paramValue);
		});
		logger.debug(`redirect: ${req.url} → ${redirectPath}`);

		return context.html(
			`<!DOCTYPE html>
<html lang=ja>
<meta name=viewport content="width=device-width,initial-scale=1">
<meta name=text-scale content=scale>
<title>ページ移動</title>
<p>このページは <a href="${escape(redirectPath)}"><code>${escape(redirectPath)}</code></a> に移動しました。`,
			301,
			{ Location: redirectPath },
		);
	});
});

/* Compress */
app.use(
	compress({
		threshold: config.response.compression.threshold,
	}),
);

/* Headers */
app.use(async (context, next) => {
	/* HSTS */
	context.header('Strict-Transport-Security', config.response.header.hsts);

	/* CSP */
	context.header('Content-Security-Policy', cspHeader(config.response.header.csp));

	/* Report */
	context.header('Reporting-Endpoints', reportingEndpointsHeader(config.response.header.reportingEndpoints));

	/* MIME スニッフィング抑止 */
	context.header('X-Content-Type-Options', 'nosniff');

	await next();
});

/* Auth */
await Promise.all(
	config.basicAuth.map(async ({ paths, realm, env: envKey }) => {
		const basicAuthHandler = await basicAuth({
			authFilePath: `${env('ROOT')}/${env('AUTH_DIR')}/${env(envKey)}`,
			realm: realm,
		});

		paths.forEach((routingPath) => {
			app.use(routingPath, basicAuthHandler);
		});
	}),
);

/* Static files */
app.use(
	serveStatic({
		root: config.static.root,
		index: config.static.index,
		precompressed: true,
		rewriteRequestPath: (urlPath) => {
			if (!urlPath.endsWith('/') && !urlPath.includes('.')) {
				/* 拡張子のない URL（e.g. /foo ） */
				const extension = config.static.extensions.find((ext) => fs.existsSync(`${config.static.root}${urlPath}${ext}`));
				if (extension !== undefined) {
					return `${urlPath}${extension}`;
				}
			}

			return urlPath;
		},
		onFound: (localPath, context) => {
			const { req, res } = context;

			const urlPath = localPath.slice(config.static.root.length).replace(/\.br$/v, '').replaceAll(path.sep, '/'); // URL のパス部分 e.g. ('/foo.html')
			const urlExtension = path.extname(urlPath); // URL の拡張子部分 (e.g. '.html')

			/* Content-Type; hono 公式に登録されていない MIME タイプを設定 */
			const contentTypeRecord =
				Object.entries(config.static.headers.contentType.path).find(([ctPath]) => ctPath === urlPath) ??
				Object.entries(config.static.headers.contentType.extension).find(([ctExt]) => ctExt === urlExtension);
			if (contentTypeRecord !== undefined) {
				const [, contentType] = contentTypeRecord;
				res.headers.set('Content-Type', contentType);
			}

			/* Cache-Control */
			const cacheControl =
				env('NODE_ENV') === 'production'
					? (config.static.headers.cacheControl.path?.find((ccPath) => ccPath.paths.includes(urlPath))?.value ??
						config.static.headers.cacheControl.extension.find((ccExt) => ccExt.extensions.includes(urlExtension))?.value ??
						config.static.headers.cacheControl.default)
					: 'no-cache';
			res.headers.set('Cache-Control', cacheControl);

			/* SourceMap */
			if (config.static.headers.sourceMap.includes(urlExtension)) {
				const mapPath = `${urlPath}.map`;

				res.headers.set('SourceMap', path.basename(mapPath));
			}

			/* CSP */
			/* TODO: 現状は静的な HTML ファイルが存在しない
			if (['.html'].includes(urlExtension)) {
				res.headers.set('Content-Security-Policy', cspHeader(config.response.header.cspHtml));
				res.headers.set('Content-Security-Policy-Report-Only', cspHeader(config.response.header.csproHtml));
			}
			*/

			/* CORS */
			if (urlPath.startsWith('/json/')) {
				const requestOrigin = req.header('Origin');
				if (requestOrigin !== undefined) {
					const allowOrigins = env('JSON_CORS_ORIGINS', 'string[]');
					if (allowOrigins.includes(requestOrigin)) {
						res.headers.set('Access-Control-Allow-Origin', requestOrigin);
					}
				}
				res.headers.append('Vary', 'Origin');
			}
		},
	}),
);

/* Routes */
app.route('/', topApp);
app.route('/list/', listApp);
app.route('/entry/', entryApp);
app.route('/category/', categoryApp);
app.route('/admin/', adminApp);
app.route(`/${config.api.dir}/summary`, apiEntriesSummaryApp);
app.route(`/${config.api.dir}/preview`, apiPreviewApp);
app.route(`/${config.api.dir}/media`, apiMediaUploadApp);
app.route(`/${config.api.dir}/clear`, apiClearApp);

/* Error pages */
app.notFound(async (context) => {
	const logger = context.get('logger');

	logger.warn(`404 Not Found: ${context.req.method} ${context.req.url}`);

	const html = (await fs.promises.readFile(`${env('ROOT')}/${env('TEMPLATE_DIR')}/${config.errorpage.notfound}`)).toString();
	return context.html(html, 404);
});
app.onError(async (err, context) => {
	const logger = context.get('logger');

	let htmlFilePath = config.errorpage.serverError;
	const headers = new Headers();

	const TITLE_4XX = 'Client error';
	const TITLE_5XX = 'Server error';

	let title = TITLE_5XX;
	if (err instanceof HTTPException) {
		if (err.status >= 400 && err.status < 500) {
			title = TITLE_4XX;

			switch (err.status) {
				case 401: {
					htmlFilePath = config.errorpage.unauthorized;

					/* 手動で `WWW-Authenticate` ヘッダーを設定 https://github.com/honojs/hono/issues/952 */
					const wwwAuthenticate = err.res?.headers.get('WWW-Authenticate');
					if (wwwAuthenticate !== null && wwwAuthenticate !== undefined) {
						headers.set('WWW-Authenticate', wwwAuthenticate);
					}
					break;
				}
				case 403: {
					/* new HTTPException(403) が指定された場合 */
					htmlFilePath = config.errorpage.forbidden;
					logger.info(err.message);
					break;
				}
				case 404: {
					/* new HTTPException(404) が指定された場合 */
					htmlFilePath = config.errorpage.notfound;
					logger.info(err.message);
					break;
				}
				default: {
					htmlFilePath = config.errorpage.clientError;
					logger.info(`${String(err.status)} ${err.message}`);
				}
			}
		} else {
			logger.error(err.message);
		}
	} else {
		logger.error(err.stack);
	}

	const status = err instanceof HTTPException ? err.status : 500;
	const message = err instanceof HTTPException ? err.message : undefined;

	if (isApi(context)) {
		const object: Problem = {
			status: status,
			title: title,
			detail: message,
		};

		headers.set('Content-Type', 'application/problem+json');

		return context.json(object, status, Object.fromEntries(headers.entries()));
	}

	const html = (await fs.promises.readFile(`${env('ROOT')}/${env('TEMPLATE_DIR')}/${htmlFilePath}`)).toString();
	return context.html(html, status, Object.fromEntries(headers.entries()));
});

if (env('NODE_ENV') !== 'test') {
	const logger = loggerBase.child({});

	serve(
		{
			fetch: app.fetch,
			port: env('HONO_PORT', 'number'),
		},
		(info) => {
			logger.info(`Server is running on http://localhost:${String(info.port)}`);
		},
	);
}

export default app;

export type { Variables };
