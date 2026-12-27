import type { FC } from 'hono/jsx';
import Anchor from './inline/Anchor.tsx';

const Book: FC<{
	landmarkId: string;
	heading: string;
	headingLevel: 2 | 3 | 4 | 5 | 6;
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
}> = async ({ landmarkId, heading, headingLevel, items }) => {
	const Heading = `h${headingLevel}` as const;

	return (
		<aside class="p-book" aria-labelledby={landmarkId}>
			<Heading className="p-book__hdg" id={landmarkId}>
				{heading}
			</Heading>

			{items.map(async ({ id, title, summary, details, linkUrl, image }) => (
				<section class="p-book__item">
					<h3 class="p-book__title" id={`${id}-title`}>
						<cite>{title}</cite>
					</h3>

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
