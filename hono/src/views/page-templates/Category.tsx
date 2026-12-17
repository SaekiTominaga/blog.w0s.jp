import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';
import type { Entry, NewlyEntry } from '../../../@types/view.d.ts';
import type { EntryCountOfCategory } from '../../util/Sidebar.ts';
import EntryList from '../components/EntryList.tsx';
import Title from '../components/Title.tsx';
import ContentHeader from '../layouts/content/Header.tsx';
import ContentMain from '../layouts/content/Main.tsx';
import PageFooter from '../layouts/page/Footer.tsx';
import PageHeader from '../layouts/page/Header.tsx';
import PageSidebar from '../layouts/page/Sidebar.tsx';

interface ElementParam {
	pagePathAbsoluteUrl: string; // U+002F (/) から始まるパス絶対 URL
	categoryName: string;
	count: number;
	entries: Entry[];
	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
	newlyEntries: NewlyEntry[];
}

const Category: FC<Readonly<ElementParam>> = async ({ pagePathAbsoluteUrl, categoryName, count, entries, entryCountOfCategoryList, newlyEntries }) => (
	<html lang="ja">
		<head>
			<meta name="viewport" content="width=device-width,initial-scale=1" />
			<meta name="text-scale" content="scale" />

			<title>富永日記帳：「{categoryName}」の記事一覧</title>

			<link rel="stylesheet" href="/style/blog.css" />
			<link rel="stylesheet" href="/style/layout_full.css" title="通常表示" />
			<link rel="alternate stylesheet" href="/style/layout_reader.css" title="リーダー表示" />
			<link rel="stylesheet" href="/style/layout_reader.css" media="print" />

			<link rel="alternate" href="/feed" type="application/atom+xml" title="「富永日記帳」の新着フィード" />

			<script src="/script/blog.mjs" type="module"></script>
			<script src="https://analytics.w0s.jp/matomo.js" async></script>
			<script src="/script/analytics.js" defer></script>
		</head>
		<body>
			<div class="l-page">
				<PageHeader pagePathAbsoluteUrl={pagePathAbsoluteUrl} />

				<main id="content" class="l-content">
					<ContentHeader>
						<Title>
							「{categoryName}」の記事一覧（<data value={count}>{count}件</data>）
						</Title>
					</ContentHeader>
					<ContentMain>
						<EntryList type="category" entries={entries} />
					</ContentMain>
				</main>

				<PageSidebar entryCountOfCategoryList={entryCountOfCategoryList} newlyEntries={newlyEntries} />

				<PageFooter />
			</div>
		</body>
	</html>
);

const getElement = (params: Readonly<ElementParam>): JSX.Element => (
	<Category
		pagePathAbsoluteUrl={params.pagePathAbsoluteUrl}
		categoryName={params.categoryName}
		count={params.count}
		entries={params.entries}
		entryCountOfCategoryList={params.entryCountOfCategoryList}
		newlyEntries={params.newlyEntries}
	/>
);

export default Category;
export { getElement };
