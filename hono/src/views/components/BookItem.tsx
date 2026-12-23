import type { FC } from 'hono/jsx';

const BookItem: FC<{
	id: string;
	title: string;
	summary: string;
	details: string;
	linkUrl: URL;
	imageSrc: string;
	imageSrc2x: string;
	imageAlt: string;
	imageWidth: number;
	imageHeight: number;
}> = async ({ id, title, summary, details, linkUrl, imageSrc, imageSrc2x, imageAlt, imageWidth, imageHeight }) => (
	<section class="p-book-item">
		<div class="p-book-item__inner">
			<div class="p-book-item__text">
				<h3 class="p-book-item__title" id={`${id}-hdg`}>
					<cite>{title}</cite>
				</h3>

				<p class="p-book-item__summary">
					<b>{summary}</b>
				</p>

				<p class="p-book-item__details">{details}</p>

				<p class="p-book-item__link">
					<a href={linkUrl.href} rel={linkUrl.host !== 'w0s.jp' ? 'external' : undefined} id={`${id}-link`} aria-labelledby={`${id}-link ${id}-hdg`}>
						{linkUrl.host === 'www.amazon.co.jp' ? 'Amazon 商品ページ' : '紹介ページ'}
					</a>
				</p>
			</div>
			<figure class="p-book-item__image">
				<img src={imageSrc} srcset={`${imageSrc2x} 2x`} alt={imageAlt} width={imageWidth} height={imageHeight} loading="lazy" />
			</figure>
		</div>
	</section>
);

export default BookItem;
