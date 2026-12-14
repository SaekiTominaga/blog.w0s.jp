import dayjs from 'dayjs';
import ejs from 'ejs';
import { type Context, Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { env } from '@w0s/env-value-type';
import PaapiItemImageUrlParser from '@w0s/paapi-item-image-url-parser';
import type { Variables } from '../app.ts';
import configHono from '../config/hono.ts';
import configList from '../config/list.ts';
import ListDao from '../db/List.ts';
import { createCache, readCache } from '../util/rendering.ts';
import Sidebar from '../util/Sidebar.ts';
import { param as validatorParam } from '../validator/list.ts';
import type { Entries } from '../../@types/view.d.ts';
// oxlint-disable-next-line import/extensions
import MarkdownTitle from '../../../remark/dist/Title.js';

/* ===== 記事リスト ===== */

const commonProcess = async (context: Context<{ Variables: Variables }>, page = 1): Promise<Response> => {
	const { req } = context;

	const dao = new ListDao(`${env('ROOT')}/${env('SQLITE_DIR')}/${env('SQLITE_BLOG')}`, {
		readonly: true,
	});

	const htmlFilePath = `${env('ROOT')}/${env('HTML_DIR')}/${configList.html.directory}/${String(page)}.html`;

	if (env('NODE_ENV') !== 'development') {
		const response = await readCache(context, htmlFilePath);
		if (response !== undefined) {
			/* サーバーのキャッシュファイルがあればそれをレスポンスで返す */
			return response;
		}
	}

	/* DB からデータ取得 */
	const entriesDto = await dao.getEntries(page, configList.maximum);
	if (entriesDto.length === 0) {
		throw new HTTPException(404, { message: `無効なページが指定: ${String(page)}` });
	}

	const sidebar = new Sidebar(dao);

	const [entryCount, entryCountOfCategoryList, newlyEntries] = await Promise.all([
		dao.getEntryCount(),
		sidebar.getEntryCountOfCategory(),
		sidebar.getNewlyEntries(configHono.sidebar.newly.maximumNumber),
	]);

	const entries: Entries = entriesDto.map((entryDto) => {
		let { image_external: imageExternal } = entryDto;
		if (imageExternal !== undefined) {
			const url = new URL(imageExternal);

			switch (url.origin) {
				case configList.imageExternal.amazon.origin: {
					/* Amazon */
					const paapi5ItemImageUrlParser = new PaapiItemImageUrlParser(new URL(imageExternal));
					paapi5ItemImageUrlParser.setSize(configList.imageExternal.amazon.size);

					imageExternal = paapi5ItemImageUrlParser.getURL();
					break;
				}
				default:
			}
		}

		return {
			id: entryDto.id,
			title: new MarkdownTitle(entryDto.title).mark(),
			imageInternal: entryDto.image_internal,
			imageExternal: imageExternal,
			registedAt: dayjs(entryDto.registed_at),
			updatedAt: entryDto.updated_at !== undefined ? dayjs(entryDto.updated_at) : undefined,
		};
	});

	const totalPage = Math.ceil(entryCount / configList.maximum);

	/* HTML 生成 */
	const htmlData = await ejs.renderFile(`${env('ROOT')}/${env('TEMPLATE_DIR')}/${configList.template}`, {
		pagePathAbsoluteUrl: req.path, // U+002F (/) から始まるパス絶対 URL
		page: page,
		totalPage: totalPage,
		entries: entries,
		entryCountOfCategoryList: entryCountOfCategoryList,
		newlyEntries: newlyEntries,
	});

	/* キャッシュファイル出力、レンダリング */
	return createCache(context, {
		path: htmlFilePath,
		data: htmlData,
	});
};

const topApp = new Hono<{ Variables: Variables }>().get('/', async (context) => commonProcess(context));

const listApp = new Hono<{ Variables: Variables }>().get('/:page{[1-9][0-9]*}', validatorParam, async (context) => {
	const { req } = context;

	const { page } = req.valid('param');

	return commonProcess(context, page);
});

export { topApp, listApp };
