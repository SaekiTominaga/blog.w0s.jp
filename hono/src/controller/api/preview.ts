import { Hono } from 'hono';
import type { Preview as ApiResponse } from '../../../../@types/api.d.ts';
// oxlint-disable-next-line import/extensions
import Markdown from '../../../../remark/dist/Markdown.js';
import type { Variables } from '../../app.ts';
import { json as validatorJson } from '../../validator/preview.ts';

/**
 * 本文プレビュー
 */

export const previewApp = new Hono<{ Variables: Variables }>().post(validatorJson, async (context) => {
	const { req } = context;

	const requestBody = req.valid('json');

	const markdown = new Markdown({ lint: true });
	const { value, messages } = await markdown.toHtml(requestBody.markdown);

	const responseData: ApiResponse = {
		html: value.toString(),
		// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment
		messages: messages,
	};

	return context.json(responseData);
});
