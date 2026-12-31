import type { FC } from 'hono/jsx';
import Anchor from './inline/Anchor.tsx';

const Book: FC<{
	sectionDepth: 1 | 2 | 3 | 4;
	landmarkId: string;
	heading: string;
	items: {
		id: string;
		title: string;
		summary: string;
		details: string;
		linkUrl: string;
		image: {
			src: string;
			src2x: string;
			alt: string;
			width: number;
			height: number;
		};
	}[];
}> = async ({ sectionDepth, landmarkId, heading, items }) => {
	const Heading = `h${sectionDepth + 1}` as 'h2' | 'h3' | 'h4' | 'h5';
	const ItemHeading = `h${sectionDepth + 2}` as 'h3' | 'h4' | 'h5' | 'h6';

	return (
		<aside class="p-book" aria-labelledby={landmarkId}>
			<Heading className="p-book__hdg" id={landmarkId}>
				{heading}
			</Heading>

			{items.map(async ({ id, title, summary, details, linkUrl, image }) => (
				<section class="p-book__item">
					<ItemHeading class="p-book__title" id={`${id}-title`}>
						<cite>{title}</cite>
					</ItemHeading>

					<p class="p-book__summary">
						<b>{summary}</b>
					</p>

					<p class="p-book__details">{details}</p>

					<p class="p-book__link">
						<Anchor href={linkUrl} id={`${landmarkId}-link`} aria-labelledby={[`${landmarkId}-link`, `${landmarkId}-title`]}>
							{/^https:\/\/www\.amazon\.[a-z]+(\.[a-z]+)?\/dp\/([A-Z0-9]{10})\/$/v.test(linkUrl) ? 'Amazon 商品ページ' : '紹介ページ'}
						</Anchor>
					</p>

					<figure class="p-book__image">
						<img src={image.src} srcset={`${image.src2x} 2x`} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
					</figure>
				</section>
			))}
		</aside>
	);
};

export default Book;
