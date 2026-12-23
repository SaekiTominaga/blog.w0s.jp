import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { NewlyEntry } from '../../../@types/view.d.ts';
import LinkBlockArrow from './LinkBlockArrow.tsx';

const SidebarLinkEntry: FC<{ id: string; heading: string; nowEntryId: number | undefined; entries: NewlyEntry[] }> = async ({
	id,
	heading,
	nowEntryId: nowId,
	entries,
}) => (
	<aside class="p-sidebar-newly" aria-labelledby={id}>
		<h2 class="p-sidebar-newly__hdg" id={id}>
			{heading}
		</h2>

		<ul class="p-sidebar-newly__links">
			{entries.map(async (entry) => (
				<li>
					<LinkBlockArrow href={entry.id !== nowId ? `/entry/${entry.id}` : undefined} text={raw(entry.title)} />
				</li>
			))}
		</ul>
	</aside>
);

export default SidebarLinkEntry;
