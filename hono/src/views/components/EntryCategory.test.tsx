import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import EntryCategory from './EntryCategory.tsx';

await test('require attributes', async () => {
	assert.equal(
		await render(<EntryCategory heading="heading" categories={['カテゴリー1', 'カテゴリー2']} />),
		'<section class="p-entry-category"><h2 class="p-entry-category__hdg">heading</h2><ul class="p-entry-category__list"><li><a href="/category/%E3%82%AB%E3%83%86%E3%82%B4%E3%83%AA%E3%83%BC1" rel="tag">カテゴリー1</a></li><li><a href="/category/%E3%82%AB%E3%83%86%E3%82%B4%E3%83%AA%E3%83%BC2" rel="tag">カテゴリー2</a></li></ul></section>',
	);
});
