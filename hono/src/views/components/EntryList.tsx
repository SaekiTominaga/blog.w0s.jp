import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { ListEntry } from '../../../@types/view.d.ts';
import EntryMeta from './EntryMeta.tsx';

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
							{entry.image !== undefined ? (
								<img
									src={entry.image.src1x}
									srcset={entry.image.src2x !== undefined ? `${entry.image.src2x} 2x` : undefined}
									alt=""
									width={entry.image.width}
									height={entry.image.height}
								/>
							) : (
								<img src="/image/noimage.svg" alt="" width="180" height="120" />
							)}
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
