import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import HeaderSite from './HeaderSite.tsx';

await test('heading', async (t) => {
	await t.test('top', async () => {
		assert.equal(
			await render(<HeaderSite pagePath="/" heading={true} siteName="name1" summary="summary1" />),
			'<hgroup class="p-header-site"><h1 class="p-header-site__name"><a>name1</a></h1><p class="p-header-site__summary">summary1</p></hgroup>',
		);
	});

	await t.test('not top', async () => {
		assert.equal(
			await render(<HeaderSite pagePath="/path" heading={true} siteName="name1" summary="summary1" />),
			'<hgroup class="p-header-site"><h1 class="p-header-site__name"><a href="/">name1</a></h1><p class="p-header-site__summary">summary1</p></hgroup>',
		);
	});
});

await test('not heading', async () => {
	assert.equal(
		await render(<HeaderSite pagePath="/" siteName="name1" summary="summary1" />),
		'<div class="p-header-site"><div class="p-header-site__name"><a href="/">name1</a></div><p class="p-header-site__summary">summary1</p></div>',
	);
});
