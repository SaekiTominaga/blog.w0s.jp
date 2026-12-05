import { Hono } from 'hono';
import type { Variables } from '../../app.ts';
import { json as validatorJson } from '../../validator/preview.ts';
import type { PreviewData, Preview as Result } from '../../../../@types/api.d.ts';
// oxlint-disable-next-line import/extensions
import Markdown from '../../../../remark/dist/Markdown.js';

/**
 * 本文プレビュー
 */

export const previewApp = new Hono<{ Variables: Variables }>().post(validatorJson, async (context) => {
	const { req } = context;

	const requestBody = req.valid('json');

	const markdown = new Markdown({ lint: true });
	const { value, messages } = await markdown.toHtml(requestBody.markdown);

	const previewData: PreviewData = {
		html: value.toString(),
		// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment
		messages: messages,
	};

	return context.json({
		data: previewData,
	} as Result);
});
