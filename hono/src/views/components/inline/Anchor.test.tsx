import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Anchor from './Anchor.tsx';

await test('minimum attributes', async () => {
	assert.equal(await render(<Anchor href="/">link</Anchor>), '<a href="/">link</a>');
});

await test('href', async (t) => {
	await t.test('internal', async () => {
		assert.equal(await render(<Anchor href="https://w0s.jp/">link</Anchor>), '<a href="https://w0s.jp/">link</a>');
	});

	await t.test('external', async () => {
		assert.equal(await render(<Anchor href="https://example.com/">link</Anchor>), '<a href="https://example.com/" rel="external">link</a>');
	});

	await t.test('Amazon', async () => {
		assert.equal(
			await render(<Anchor href="https://www.amazon.co.jp/dp/4802216769/">link</Anchor>),
			'<a href="https://www.amazon.co.jp/dp/4802216769/ref=nosim?tag=w0s.jp-22" rel="external">link</a>',
		);
	});
});

await test('id', async () => {
	assert.equal(
		await render(
			<Anchor href="/" id="id">
				link
			</Anchor>,
		),
		'<a href="/" id="id">link</a>',
	);
});

await test('aria-labelledby', async () => {
	assert.equal(
		await render(
			<Anchor href="/" aria-labelledby={['a', 'b']}>
				link
			</Anchor>,
		),
		'<a href="/" aria-labelledby="a b">link</a>',
	);
});
