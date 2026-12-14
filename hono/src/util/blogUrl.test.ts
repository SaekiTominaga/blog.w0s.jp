import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { getEntryUrl, getImageUrl, getImageUrlOgp } from './blogUrl.ts';

await test('getEntryUrl', () => {
	assert.equal(getEntryUrl(123, 'http://example.com'), 'http://example.com/entry/123');
});

await test('getImageUrl', async (t) => {
	await t.test('undefined', () => {
		const url = getImageUrl(undefined, { width: 100, height: 200 });
		assert.equal(url, undefined);
	});

	await t.test('internal', () => {
		const url = getImageUrl('foo.jpg', { width: 100, height: 200 });
		assert.equal(url?.['1x'], '/entry/image/thumb/foo.jpg@d=100x200;q=60.avif');
		assert.equal(url['2x'], '/entry/image/thumb/foo.jpg@d=200x400;q=30.avif');
	});

	await t.test('Amazon', () => {
		const url = getImageUrl(new URL('https://m.media-amazon.com/images/I/foo.jpg'), { width: 100, height: 200 });
		assert.equal(url?.['1x'], 'https://m.media-amazon.com/images/I/foo._SL200_.jpg');
		assert.equal(url['2x'], 'https://m.media-amazon.com/images/I/foo._SL400_.jpg');
	});

	await t.test('external', () => {
		const url = getImageUrl(new URL('https://example.com/foo.jpg'), { width: 100, height: 200 });
		assert.equal(url?.['1x'], 'https://example.com/foo.jpg');
		assert.equal(url['2x'], undefined);
	});
});

await test('getImageUrlOgp', async (t) => {
	await t.test('undefined', () => {
		const url = getImageUrlOgp(undefined, 'http://example.com');
		assert.equal(url, undefined);
	});

	await t.test('internal', () => {
		const url = getImageUrlOgp('foo.jpg', 'http://example.com');
		assert.equal(url?.toString(), 'http://example.com/entry/image/foo.jpg');
	});

	await t.test('external', () => {
		const url = getImageUrlOgp(new URL('https://example.net/foo.jpg'), 'http://example.com');
		assert.equal(url?.toString(), 'https://example.net/foo.jpg');
	});
});
