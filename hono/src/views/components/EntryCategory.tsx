import type { FC } from 'hono/jsx';

const EntryCategory: FC<{ heading: string; categories: string[] }> = async ({ heading, categories }) => (
	<section class="p-entry-category">
		<h2 class="p-entry-category__hdg">{heading}</h2>

		<ul class="p-entry-category__list">
			{categories.map(async (categoryName) => (
				<li>
					<a href={`/category/${encodeURIComponent(categoryName)}`} rel="tag">
						{categoryName}
					</a>
				</li>
			))}
		</ul>
	</section>
);

export default EntryCategory;
