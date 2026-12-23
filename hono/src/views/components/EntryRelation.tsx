import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { ListEntry } from '../../../@types/view.d.ts';
import EntryThumbnail from './inline/EntryThumbnail.tsx';

const EntryRelation: FC<{ heading: string; relations: Omit<ListEntry, 'updatedAt'>[] }> = async ({ heading, relations }) => (
	<section class="p-entry-relation">
		<h2 class="p-entry-relation__hdg">{heading}</h2>

		<ul class="p-entry-relation__list">
			{relations.map(async (relation) => (
				<li>
					<div class="p-entry-relation-item">
						<a href={String(relation.id)}>
							<span class="p-entry-relation-item__thumb">
								<EntryThumbnail image={relation.image} />
							</span>
							<span class="p-entry-relation-item__title">{raw(relation.title)}</span>
						</a>
						<div class="p-entry-relation-item__meta">
							<time datetime={relation.registedAt.format('YYYY-MM-DDTHH:mm:ssZ')}>{relation.registedAt.format('YYYY年M月D日')}</time>
						</div>
					</div>
				</li>
			))}
		</ul>
	</section>
);

export default EntryRelation;
