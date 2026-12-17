import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { getEntryUrl, getThumbImage, getImageUrlOgp } from './blogUrl.ts';

await test('getEntryUrl', () => {
	assert.equal(getEntryUrl(123, 'http://example.com'), 'http://example.com/entry/123');
});

await test('getImageUrl', async (t) => {
	await t.test('undefined', () => {
		const image = getThumbImage(
			{
				filenameOrUrl: undefined,
				width: undefined,
				height: undefined,
			},
			{ maxWidth: 100, maxHeight: 200 },
		);
		assert.equal(image, undefined);
	});

	await t.test('internal', () => {
		const image = getThumbImage(
			{
				filenameOrUrl: 'foo.jpg',
				width: undefined,
				height: undefined,
			},
			{ maxWidth: 100, maxHeight: 200 },
		);
		assert.equal(image?.src1x, '/entry/image/thumb/foo.jpg@d=100x200;q=60.avif');
		assert.equal(image.src2x, '/entry/image/thumb/foo.jpg@d=200x400;q=30.avif');
	});

	await t.test('Amazon', () => {
		const image = getThumbImage(
			{
				filenameOrUrl: new URL('https://m.media-amazon.com/images/I/foo.jpg'),
				width: undefined,
				height: undefined,
			},
			{ maxWidth: 100, maxHeight: 200 },
		);
		assert.equal(image?.src1x, 'https://m.media-amazon.com/images/I/foo._SL200_.jpg');
		assert.equal(image.src2x, 'https://m.media-amazon.com/images/I/foo._SL400_.jpg');
	});

	await t.test('external', () => {
		const image = getThumbImage(
			{
				filenameOrUrl: new URL('https://example.com/foo.jpg'),
				width: undefined,
				height: undefined,
			},
			{ maxWidth: 100, maxHeight: 200 },
		);
		assert.equal(image?.src1x, 'https://example.com/foo.jpg');
		assert.equal(image.src2x, undefined);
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
