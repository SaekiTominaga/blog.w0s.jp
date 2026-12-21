import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import BookItem from './BookItem.tsx';

await test('require attributes', async () => {
	assert.equal(
		await render(
			<BookItem
				id="id1"
				title="title"
				summary="summary"
				details="details"
				linkUrl={new URL('http://example.com/')}
				imageSrc="image.png"
				imageSrc2x="image@2x.png"
				imageAlt="image alt"
				imageWidth={100}
				imageHeight={120}
			/>,
		),
		'<section class="p-book-item"><div class="p-book-item__inner"><div class="p-book-item__text"><h3 class="p-book-item__title" id="id1-hdg"><cite>title</cite></h3><p class="p-book-item__summary"><b>summary</b></p><p class="p-book-item__details">details</p><p class="p-book-item__link"><a href="http://example.com/" rel="external" id="id1-link" aria-labelledby="id1-link id1-hdg">紹介ページ</a></p></div><figure class="p-book-item__image"><img src="image.png" srcset="image@2x.png 2x" alt="image alt" width="100" height="120" loading="lazy"/></figure></div></section>',
	);
});

await test('internal link', async () => {
	assert.equal(
		await render(
			<BookItem
				id="id2"
				title="title"
				summary="summary"
				details="details"
				linkUrl={new URL('http://w0s.jp/')}
				imageSrc="image.png"
				imageSrc2x="image@2x.png"
				imageAlt="image alt"
				imageWidth={100}
				imageHeight={120}
			/>,
		),
		'<section class="p-book-item"><div class="p-book-item__inner"><div class="p-book-item__text"><h3 class="p-book-item__title" id="id2-hdg"><cite>title</cite></h3><p class="p-book-item__summary"><b>summary</b></p><p class="p-book-item__details">details</p><p class="p-book-item__link"><a href="http://w0s.jp/" id="id2-link" aria-labelledby="id2-link id2-hdg">紹介ページ</a></p></div><figure class="p-book-item__image"><img src="image.png" srcset="image@2x.png 2x" alt="image alt" width="100" height="120" loading="lazy"/></figure></div></section>',
	);
});

await test('amazon', async () => {
	assert.equal(
		await render(
			<BookItem
				id="id3"
				title="title"
				summary="summary"
				details="details"
				linkUrl={new URL('http://www.amazon.co.jp/')}
				imageSrc="image.png"
				imageSrc2x="image@2x.png"
				imageAlt="image alt"
				imageWidth={100}
				imageHeight={120}
			/>,
		),
		'<section class="p-book-item"><div class="p-book-item__inner"><div class="p-book-item__text"><h3 class="p-book-item__title" id="id3-hdg"><cite>title</cite></h3><p class="p-book-item__summary"><b>summary</b></p><p class="p-book-item__details">details</p><p class="p-book-item__link"><a href="http://www.amazon.co.jp/" rel="external" id="id3-link" aria-labelledby="id3-link id3-hdg">Amazon 商品ページ</a></p></div><figure class="p-book-item__image"><img src="image.png" srcset="image@2x.png 2x" alt="image alt" width="100" height="120" loading="lazy"/></figure></div></section>',
	);
});
