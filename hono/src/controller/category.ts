import { env } from '@w0s/env-value-type';
import dayjs from 'dayjs';
import filenamify from 'filenamify';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
// oxlint-disable-next-line import/extensions
import MarkdownTitle from '../../../remark/dist/Title.js';
import type { ListEntry } from '../../@types/view.d.ts';
import type { Variables } from '../app.ts';
import configCategory from '../config/category.ts';
import configHono from '../config/hono.ts';
import CategoryDao from '../db/Category.ts';
import { getThumbImage } from '../util/image.ts';
import { createCache, readCache } from '../util/rendering.ts';
import Sidebar from '../util/Sidebar.ts';
import { param as validatorParam } from '../validator/category.ts';
import { getElement } from '../views/page-templates/Category.tsx';

/* ===== カテゴリー ===== */

export const categoryApp = new Hono<{ Variables: Variables }>().get('/:categoryName', validatorParam, async (context) => {
	const { req } = context;

	const { categoryName } = req.valid('param');

	const dao = new CategoryDao(`${env('ROOT')}/${env('SQLITE_DIR')}/${env('SQLITE_BLOG')}`, {
		readonly: true,
	});

	const htmlFilePath = `${env('ROOT')}/${env('HTML_DIR')}/${configCategory.html.directory}/${filenamify(categoryName)}.html`;

	if (env('NODE_ENV') !== 'development') {
		const response = await readCache(context, htmlFilePath);
		if (response !== undefined) {
			/* サーバーのキャッシュファイルがあればそれをレスポンスで返す */
			return response;
		}
	}

	/* DB からデータ取得 */
	const entriesDto = await dao.getEntries(categoryName);
	if (entriesDto.length === 0) {
		throw new HTTPException(404, { message: `無効なカテゴリが指定: ${categoryName}` });
	}

	const sidebar = new Sidebar(dao);

	const [entryCountOfCategoryList, newlyEntries] = await Promise.all([
		sidebar.getEntryCountOfCategory(),
		sidebar.getNewlyEntries(configHono.sidebar.newly.maximumNumber),
	]);

	const entries = entriesDto.map((entryDto): ListEntry => ({
		id: entryDto.id,
		title: new MarkdownTitle(entryDto.title).mark(),
		image: getThumbImage(
			{
				filenameOrUrl: entryDto.image_internal ?? entryDto.image_external,
				width: entryDto.image_width,
				height: entryDto.image_height,
			},
			configCategory.image,
		),
		registedAt: dayjs(entryDto.registed_at),
		updatedAt: entryDto.updated_at !== undefined ? dayjs(entryDto.updated_at) : undefined,
	}));

	/* キャッシュファイル出力、レンダリング */
	return createCache(context, {
		path: htmlFilePath,
		element: getElement({
			pagePathAbsoluteUrl: req.path, // U+002F (/) から始まるパス絶対 URL
			categoryName: categoryName,
			count: entries.length,
			entries: entries,
			entryCountOfCategoryList: entryCountOfCategoryList,
			newlyEntries: newlyEntries,
		}),
	});
});
