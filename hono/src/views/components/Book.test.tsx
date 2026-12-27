import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import Book from './Book.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(
			<Book
				landmarkId="id1"
				heading="heading"
				headingLevel={2}
				items={[
					{
						id: 'id1',
						title: 'title1',
						summary: 'summary1',
						details: 'details1',
						linkUrl: 'http://example.com/item1',
						image: {
							src: 'image1.png',
							src2x: 'image1@2x.png',
							alt: 'alt1',
							width: 101,
							height: 201,
						},
					},
					{
						id: 'id2',
						title: 'title2',
						summary: 'summary2',
						details: 'details2',
						linkUrl: 'https://www.amazon.co.jp/dp/4802216769/',
						image: {
							src: 'image2.png',
							src2x: 'image2@2x.png',
							alt: 'alt2',
							width: 102,
							height: 202,
						},
					},
				]}
			/>,
		),
		'<aside class="p-book" aria-labelledby="id1"><h2 class="p-book__hdg" id="id1">heading</h2><section class="p-book__item"><h3 class="p-book__title" id="id1-title"><cite>title1</cite></h3><p class="p-book__summary"><b>summary1</b></p><p class="p-book__details">details1</p><p class="p-book__link"><a href="http://example.com/item1" rel="external" id="id1-link" aria-labelledby="id1-link id1-title">紹介ページ</a></p><figure class="p-book__image"><img src="image1.png" srcset="image1@2x.png 2x" alt="alt1" width="101" height="201" loading="lazy"/></figure></section><section class="p-book__item"><h3 class="p-book__title" id="id2-title"><cite>title2</cite></h3><p class="p-book__summary"><b>summary2</b></p><p class="p-book__details">details2</p><p class="p-book__link"><a href="https://www.amazon.co.jp/dp/4802216769/ref=nosim?tag=w0s.jp-22" rel="external" id="id1-link" aria-labelledby="id1-link id1-title">Amazon 商品ページ</a></p><figure class="p-book__image"><img src="image2.png" srcset="image2@2x.png 2x" alt="alt2" width="102" height="202" loading="lazy"/></figure></section></aside>',
	);
});
