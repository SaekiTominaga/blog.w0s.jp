import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { ListEntry } from '../../../@types/view.d.ts';
import EntryMeta from './EntryMeta.tsx';
import EntryThumbnail from './inline/EntryThumbnail.tsx';

const EntryList: FC<{ type: 'list' | 'category'; entries: ListEntry[] }> = async ({ type, entries }) => (
	<ul class={['p-entry-list', `-${type}`].join(' ')}>
		{entries.map(async (entry) => (
			<li>
				<div class="p-entry-list__item">
					<a href={`/entry/${entry.id}`}>
						<span class="p-entry-list__title">
							<span class="p-entry-list__link">{raw(entry.title)}</span>
						</span>
						<span class="p-entry-list__thumb">
							<EntryThumbnail image={entry.image} />
						</span>
					</a>
					<div class="p-entry-list__meta">
						<EntryMeta registedAt={entry.registedAt} updatedAt={entry.updatedAt} />
					</div>
				</div>
			</li>
		))}
	</ul>
);

export default EntryList;
