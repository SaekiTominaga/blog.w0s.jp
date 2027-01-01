import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import type { Preview, Problem } from '../../../../@types/api.d.ts';
import app from '../../app.ts';

await test('GET', async () => {
	const res = await app.request('/api/preview');

	assert.equal(res.status, 404);
	assert.equal(res.headers.get('Content-Type')?.startsWith('text/html'), true);
});

await test('invalid paramater', async () => {
	const res = await app.request('/api/preview', {
		method: 'post',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			xxx: 'xxx',
		}),
	});

	assert.equal(res.status, 400);
	assert.equal(res.headers.get('Content-Type'), 'application/problem+json');

	const json = (await res.json()) as Problem;

	assert.equal(json.status, 400);
	assert.equal(json.title, 'Client error');
	assert.equal(json.detail, 'The `md` parameter is invalid');
});

await test('not JSON', async () => {
	const res = await app.request('/api/preview', {
		method: 'post',
		body: JSON.stringify({
			md: `text`,
		}),
	});

	assert.equal(res.status, 400);
	assert.equal(res.headers.get('Content-Type'), 'application/problem+json');

	const json = (await res.json()) as Problem;

	assert.equal(json.status, 400);
	assert.equal(json.title, 'Client error');
	assert.equal(json.detail, 'The `md` parameter is invalid');
});

await test('no error', async () => {
	const res = await app.request('/api/preview', {
		method: 'post',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			md: `text*em*`,
		}),
	});

	assert.equal(res.status, 200);
	assert.equal(res.headers.get('Content-Type'), 'application/json');

	const json = (await res.json()) as Preview;

	assert.equal(json.html, '<p>text<em>em</em></p>');
	assert.equal(json.messages.length, 0);
});
