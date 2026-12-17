import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { NewlyEntry } from '../../../../@types/view.d.ts';
import type { EntryCountOfCategory } from '../../../util/Sidebar.ts';

const PageSidebar: FC<{
	entryId?: number;
	categoryName?: string;
	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
	newlyEntries: NewlyEntry[];
}> = async ({ entryId, categoryName, entryCountOfCategoryList, newlyEntries }) => (
	<div id="sidebar" class="l-sidebar">
		<aside class="p-sidebar-categories" aria-labelledby="landmark-category-label">
			<h2 class="p-sidebar-categories__hdg" id="landmark-category-label">
				記事カテゴリー
			</h2>

			<w0s-tab tablist-label="記事カテゴリー" tabpanel-focus="false" storage-key="sidebar-category-tab">
				{[...entryCountOfCategoryList].map(async ([groupName]) => (
					<a href={`#category-tab-${groupName}`} slot="tab" class="p-sidebar-categories__item">
						{groupName}
					</a>
				))}
				{[...entryCountOfCategoryList].map(async ([groupName, countDataList]) => (
					<div slot="tabpanel" class="p-sidebar-categories__panel" id={`category-tab-${groupName}`}>
						<ul class="p-sidebar-link -category">
							{countDataList.map(async (countData) => (
								<li>
									{countData.categoryName === categoryName ? (
										<a aria-current="page">
											{countData.categoryName}
											<span class="p-sidebar-link__icon c-entry-count">
												<span class="c-entry-count__num">{countData.count}</span>件
											</span>
										</a>
									) : (
										<a href={`/category/${encodeURI(countData.categoryName)}`}>
											{countData.categoryName}
											<span class="p-sidebar-link__icon c-entry-count">
												<span class="c-entry-count__num">{countData.count}</span>件
											</span>
										</a>
									)}
								</li>
							))}
						</ul>
					</div>
				))}
			</w0s-tab>
		</aside>

		<aside class="p-sidebar-entries" aria-labelledby="landmark-newly-label">
			<h2 class="p-sidebar-entries__hdg" id="landmark-newly-label">
				最近の記事
			</h2>

			<ul class="p-sidebar-link -entry">
				{newlyEntries.map(async (newlyEntry) => (
					<li>
						{newlyEntry.id === entryId ? <a aria-current="page">{raw(newlyEntry.title)}</a> : <a href={`/entry/${newlyEntry.id}`}>{raw(newlyEntry.title)}</a>}
					</li>
				))}
			</ul>
		</aside>
	</div>
);

export default PageSidebar;
