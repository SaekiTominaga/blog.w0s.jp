import type { FC } from 'hono/jsx';
import type { EntryCountOfCategory } from '../../../@types/view.d.ts';
import EntryCount from './inline/EntryCount.tsx';
import LinkBlockArrow from './LinkBlockArrow.tsx';

const SidebarCategory: FC<{
	id: string;
	heading: string;
	nowCategory: string | undefined;
	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
}> = async ({ id, heading, nowCategory, entryCountOfCategoryList }) => (
	<aside class="p-sidebar-categories" aria-labelledby={id}>
		<h2 class="p-sidebar-categories__hdg" id={id}>
			{heading}
		</h2>

		<w0s-tab tablist-label={heading} tabpanel-focus="false" storage-key="sidebar-category-tab">
			{[...entryCountOfCategoryList].map(async ([groupName]) => (
				<a href={`#category-tab-${groupName}`} slot="tab" class="p-sidebar-categories__item">
					{groupName}
				</a>
			))}
			{[...entryCountOfCategoryList].map(async ([groupName, countDataList]) => (
				<div slot="tabpanel" class="p-sidebar-categories__panel" id={`category-tab-${groupName}`}>
					<ul class="p-sidebar-categories__links">
						{countDataList.map(async (category) => (
							<li>
								<LinkBlockArrow
									href={category.categoryName !== nowCategory ? `/category/${encodeURIComponent(category.categoryName)}` : undefined}
									text={
										<>
											{category.categoryName}
											<> </>
											<EntryCount value={category.count} />
										</>
									}
								/>
							</li>
						))}
					</ul>
				</div>
			))}
		</w0s-tab>
	</aside>
);

export default SidebarCategory;
