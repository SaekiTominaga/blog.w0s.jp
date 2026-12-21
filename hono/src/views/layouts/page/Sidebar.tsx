import type { FC } from 'hono/jsx';
import type { EntryCountOfCategory, NewlyEntry } from '../../../../@types/view.d.ts';
import SidebarCategory from '../../components/SidebarCategory.tsx';
import SidebarNewly from '../../components/SidebarNewly.tsx';

const PageSidebar: FC<{
	entryId?: number;
	categoryName?: string;
	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
	newlyEntries: NewlyEntry[];
}> = async ({ entryId, categoryName, entryCountOfCategoryList, newlyEntries }) => (
	<div id="sidebar" class="l-sidebar">
		<div class="l-sidebar__category">
			<SidebarCategory id="landmark-category-label" heading="記事カテゴリー" nowCategory={categoryName} entryCountOfCategoryList={entryCountOfCategoryList} />
		</div>

		<div class="l-sidebar__newly">
			<SidebarNewly id="landmark-newly-label" heading="最近の記事" nowEntryId={entryId} entries={newlyEntries} />
		</div>
	</div>
);

export default PageSidebar;
