import dayjs from 'dayjs';
import ejs from 'ejs';
import { Hono } from 'hono';
import type { JSX } from 'hono/jsx/jsx-runtime';
import { HTTPException } from 'hono/http-exception';
import { env } from '@w0s/env-value-type';
import type { Variables } from '../app.ts';
import configEntry from '../config/entry.ts';
import configHono from '../config/hono.ts';
import EntryDao from '../db/Entry.ts';
import { getImageExternalService, getThumbImage } from '../util/image.ts';
import { createCache, readCache } from '../util/rendering.ts';
import Sidebar from '../util/Sidebar.ts';
import { param as validatorParam } from '../validator/entry.ts';
import type { Entry } from '../../@types/view.d.ts';
// oxlint-disable-next-line import/extensions
import Markdown from '../../../remark/dist/Markdown.js';
// oxlint-disable-next-line import/extensions
import MarkdownTitle from '../../../remark/dist/Title.js';

/* ===== 記事 ===== */

export const entryApp = new Hono<{ Variables: Variables }>().get('/:entryId{[1-9][0-9]*}', validatorParam, async (context) => {
	const { req } = context;

	const { entryId } = req.valid('param');

	const dao = new EntryDao(`${env('ROOT')}/${env('SQLITE_DIR')}/${env('SQLITE_BLOG')}`, {
		readonly: true,
	});

	const htmlFilePath = `${env('ROOT')}/${env('HTML_DIR')}/${configEntry.html.directory}/${String(entryId)}.html`;

	if (env('NODE_ENV') !== 'development') {
		const response = await readCache(context, htmlFilePath);
		if (response !== undefined) {
			/* サーバーのキャッシュファイルがあればそれをレスポンスで返す */
			return response;
		}
	}

	/* DB からデータ取得 */
	const entryDto = await dao.findEntry(entryId);
	if (entryDto === undefined) {
		throw new HTTPException(404, { message: `無効なエントリが指定: ${String(entryId)}` });
	}

	const markdown = new Markdown();

	const sidebar = new Sidebar(dao);

	const [message, categoriesDto, relationDataListDto, entryCountOfCategoryList, newlyEntries] = await Promise.all([
		markdown.toHtml(entryDto.message),
		dao.getCategories(entryId),
		dao.getRelations(entryId),
		sidebar.getEntryCountOfCategory(),
		sidebar.getNewlyEntries(configHono.sidebar.newly.maximumNumber),
	]);

	const relations = relationDataListDto.map((relationData): Entry => ({
		id: relationData.id,
		title: new MarkdownTitle(relationData.title).mark(),
		image: getThumbImage(
			{
				filenameOrUrl: relationData.image_internal ?? relationData.image_external,
				width: relationData.image_width,
				height: relationData.image_height,
			},
			configEntry.relation.image,
		),
		registedAt: dayjs(relationData.registed_at),
	}));

	const structuredData = {
		title: entryDto.title,
		titleMarked: new MarkdownTitle(entryDto.title).mark(),
		datePublished: dayjs(entryDto.registed_at),
		dateModified: entryDto.updated_at !== undefined ? dayjs(entryDto.updated_at) : undefined,
		description: entryDto.description,
		image: getImageExternalService(
			{
				filenameOrUrl: entryDto.image_internal ?? entryDto.image_external,
				width: entryDto.image_width,
				height: entryDto.image_height,
			},
			env('ORIGIN'),
		),
	}; // 構造データ

	const jsonLd = new Map<string, string | string[] | object>([
		['@context', 'https://schema.org/'],
		['@type', 'BlogPosting'],
		['datePublished', structuredData.datePublished.format('YYYY-MM-DDTHH:mm:ssZ')],
	]);
	if (structuredData.dateModified !== undefined) {
		jsonLd.set('dateModified', structuredData.dateModified.format('YYYY-MM-DDTHH:mm:ssZ'));
	}
	jsonLd.set('headline', structuredData.title);
	if (structuredData.description !== undefined) {
		jsonLd.set('description', structuredData.description);
	}
	if (structuredData.image !== undefined) {
		jsonLd.set('image', structuredData.image.url.toString());
	}

	/* HTML 生成 */
	const htmlData = await ejs.renderFile(`${env('ROOT')}/${env('TEMPLATE_DIR')}/${configEntry.template}`, {
		pagePathAbsoluteUrl: req.path, // U+002F (/) から始まるパス絶対 URL
		entryId: entryId,
		structuredData: structuredData,
		jsonLd: Object.fromEntries(jsonLd),

		message: message.value.toString(),

		categoryNames: categoriesDto.map((category) => category.name),
		categoryFileNames: categoriesDto.map((category) => category.file_name).find((fileName) => fileName !== undefined),
		relations: relations,

		entryCountOfCategoryList: entryCountOfCategoryList,
		newlyEntries: newlyEntries,
	});

	/* キャッシュファイル出力、レンダリング */
	return createCache(context, {
		path: htmlFilePath,
		element: htmlData as JSX.Element, // TODO: 暫定対応
	});
});
