import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import SidebarCategory from './SidebarCategory.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(
			<SidebarCategory
				id="id"
				heading="heading"
				nowCategory="カテゴリー1"
				entryCountOfCategoryList={
					new Map([
						[
							'catgroup1',
							[
								{
									categoryName: 'カテゴリー1',
									count: 1,
								},
								{
									categoryName: 'カテゴリー2',
									count: 2,
								},
							],
						],
						[
							'catgroup2',
							[
								{
									categoryName: 'カテゴリー3',
									count: 3,
								},
							],
						],
					])
				}
			/>,
		),
		'<aside class="p-category" aria-labelledby="id"><h2 class="p-category__hdg" id="id">heading</h2><w0s-tab tablist-label="heading" tabpanel-focus="false" storage-key="sidebar-category-tab"><a href="#category-tab-catgroup1" slot="tab" class="p-category__item">catgroup1</a><a href="#category-tab-catgroup2" slot="tab" class="p-category__item">catgroup2</a><div slot="tabpanel" class="p-category__panel" id="category-tab-catgroup1"><ul class="p-category__links"><li><a aria-current="page" class="c-link-block-arrow"><span class="c-link-block-arrow__text">カテゴリー1 <data value="1" class="c-entry-count"><span class="c-entry-count__num">1</span>件</data></span></a></li><li><a href="/category/%E3%82%AB%E3%83%86%E3%82%B4%E3%83%AA%E3%83%BC2" class="c-link-block-arrow"><span class="c-link-block-arrow__text">カテゴリー2 <data value="2" class="c-entry-count"><span class="c-entry-count__num">2</span>件</data></span></a></li></ul></div><div slot="tabpanel" class="p-category__panel" id="category-tab-catgroup2"><ul class="p-category__links"><li><a href="/category/%E3%82%AB%E3%83%86%E3%82%B4%E3%83%AA%E3%83%BC3" class="c-link-block-arrow"><span class="c-link-block-arrow__text">カテゴリー3 <data value="3" class="c-entry-count"><span class="c-entry-count__num">3</span>件</data></span></a></li></ul></div></w0s-tab></aside>',
	);
});
