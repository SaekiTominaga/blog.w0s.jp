import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import ListPageNav from './ListPageNav.tsx';

await test('1', async () => {
	assert.equal(
		await render(<ListPageNav page={1} totalPage={4} />),
		'<nav class="p-page-nav" aria-label="前後記事">  <a href="/list/2" rel="next" class="p-page-nav__link -next">古い記事</a></nav>',
	);
});

await test('2', async () => {
	assert.equal(
		await render(<ListPageNav page={2} totalPage={4} />),
		'<nav class="p-page-nav" aria-label="前後記事"> <a href="/" rel="prev" class="p-page-nav__link -prev">新しい記事（最新）</a> <a href="/list/3" rel="next" class="p-page-nav__link -next">古い記事</a></nav>',
	);
});

await test('3', async () => {
	assert.equal(
		await render(<ListPageNav page={3} totalPage={4} />),
		'<nav class="p-page-nav" aria-label="前後記事"><a href="/" class="p-page-nav__link -start">最新</a> <a href="/list/2" rel="prev" class="p-page-nav__link -prev">新しい記事</a> <a href="/list/4" rel="next" class="p-page-nav__link -next">古い記事</a></nav>',
	);
});

await test('last', async () => {
	assert.equal(
		await render(<ListPageNav page={2} totalPage={2} />),
		'<nav class="p-page-nav" aria-label="前後記事"> <a href="/" rel="prev" class="p-page-nav__link -prev">新しい記事（最新）</a> </nav>',
	);
});
