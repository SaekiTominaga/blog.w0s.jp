import type { FC } from 'hono/jsx';

const Book: FC<{
	landmarkId: string;
	heading: string;
	headingLevel: 2 | 3 | 4 | 5 | 6;
	items: {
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
	}[];
}> = async ({ landmarkId, heading, headingLevel, items }) => {
	const Heading = `h${headingLevel}` as const;

	return (
		<aside class="p-book" aria-labelledby={landmarkId}>
			<Heading className="p-book__hdg" id={landmarkId}>
				{heading}
			</Heading>

			{items.map(async ({ id, title, summary, details, linkUrl, imageSrc, imageSrc2x, imageAlt, imageWidth, imageHeight }) => (
				<section class="p-book__item">
					<h3 class="p-book__title" id={`${id}-title`}>
						<cite>{title}</cite>
					</h3>

					<p class="p-book__summary">
						<b>{summary}</b>
					</p>

					<p class="p-book__details">{details}</p>

					<p class="p-book__link">
						<a
							href={linkUrl.href}
							rel={linkUrl.host !== 'w0s.jp' ? 'external' : undefined}
							id={`${landmarkId}-link`}
							aria-labelledby={`${landmarkId}-link ${landmarkId}-title`}
						>
							{linkUrl.host === 'www.amazon.co.jp' ? 'Amazon 商品ページ' : '紹介ページ'}
						</a>
					</p>

					<figure class="p-book__image">
						<img src={imageSrc} srcset={`${imageSrc2x} 2x`} alt={imageAlt} width={imageWidth} height={imageHeight} loading="lazy" />
					</figure>
				</section>
			))}
		</aside>
	);
};

export default Book;
