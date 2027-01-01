import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import { test } from 'node:test';
import { env } from '@w0s/env-value-type';
import type { Post, Problem } from '../../../../@types/api.d.ts';
import app from '../../app.ts';
import { getAuthFile } from '../../util/auth.ts';

const auth = (await getAuthFile(`${env('ROOT')}/${env('AUTH_DIR')}/${env('AUTH_FILE_ADMIN')}`)).at(0);
const authorization = `Basic ${Buffer.from(`${String(auth?.username)}:${String(auth?.password.orig)}`).toString('base64')}`;

await test('GET', async () => {
	const res = await app.request('/api/clear', {
		headers: { Authorization: authorization },
	});

	assert.equal(res.status, 404);
	assert.equal(res.headers.get('Content-Type')?.startsWith('text/html'), true);
});

await test('no auth', async () => {
	const res = await app.request('/api/clear', {
		method: 'post',
	});

	assert.equal(res.status, 401);
	assert.equal(res.headers.get('Content-Type'), 'application/problem+json');

	const json = (await res.json()) as Problem;

	assert.equal(json.status, 401);
	assert.equal(json.title, 'Client error');
	assert.equal(json.detail, '');
});

await test('validator', async (t) => {
	await t.test('response', async (t2) => {
		await t2.test('array', async () => {
			const formData = new FormData();
			formData.append('response', 'foo1');
			formData.append('response', 'foo2');

			const res = await app.request('/api/clear', {
				method: 'post',
				headers: { Authorization: authorization },
				body: formData,
			});

			assert.equal(res.status, 400);
			assert.equal(res.headers.get('Content-Type'), 'application/problem+json');

			const json = (await res.json()) as Problem;

			assert.equal(json.status, 400);
			assert.equal(json.title, 'Client error');
			assert.equal(json.detail, 'The `response` parameter can only be singular');
		});

		await t2.test('invalid string', async () => {
			const formData = new FormData();
			formData.append('response', 'foo');

			const res = await app.request('/api/clear', {
				method: 'post',
				headers: { Authorization: authorization },
				body: formData,
			});

			assert.equal(res.status, 400);
			assert.equal(res.headers.get('Content-Type'), 'application/problem+json');

			const json = (await res.json()) as Problem;

			assert.equal(json.status, 400);
			assert.equal(json.title, 'Client error');
			assert.equal(json.detail, 'The `response` parameter is invalid');
		});
	});
});

await test('no error', async () => {
	const res = await app.request('/api/clear', {
		method: 'post',
		headers: { Authorization: authorization },
	});

	assert.equal(res.status, 200);
	assert.equal(res.headers.get('Content-Type'), 'application/json');
});

await test('response', async (t) => {
	await t.test('JSON', async () => {
		const res = await app.request('/api/clear', {
			method: 'post',
			headers: { Authorization: authorization },
		});

		const json = (await res.json()) as Post;

		assert.equal(Array.isArray(json), true);
		if (Array.isArray(json)) {
			assert.equal(
				json.every((result) => result.success),
				true,
			);
		}
	});

	await t.test('Text', async () => {
		const formData = new FormData();
		formData.append('response', 'text');

		await fs.promises.writeFile(`${env('ROOT')}/${env('HTML_DIR')}/__test`, '');

		const res = await app.request('/api/clear', {
			method: 'post',
			headers: { Authorization: authorization },
			body: formData,
		});

		const text = await res.text();

		assert.match(
			text,
			/^✅ キャッシュファイル削除に成功（[0-9]+ファイル）\n✅ フィード生成に成功（[0-9]+ファイル）\n✅ サイトマップ生成に成功（[0-9]+ファイル）\n✅ 新着 JSON ファイル生成に成功（[0-9]+ファイル）\n\n$/v,
		);
	});
});
