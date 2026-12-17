import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';
import type { Entry, NewlyEntry } from '../../../@types/view.d.ts';
import type { EntryCountOfCategory } from '../../util/Sidebar.ts';
import EntryList from '../components/EntryList.tsx';
import ListPageNav from '../components/ListPageNav.tsx';
import ContentFooter from '../layouts/content/Footer.tsx';
import ContentHeader from '../layouts/content/Header.tsx';
import ContentMain from '../layouts/content/Main.tsx';
import PageFooter from '../layouts/page/Footer.tsx';
import PageHeader from '../layouts/page/Header.tsx';
import PageSidebar from '../layouts/page/Sidebar.tsx';

interface ElementParam {
	pagePathAbsoluteUrl: string; // U+002F (/) から始まるパス絶対 URL
	page: number;
	totalPage: number;
	entries: Entry[];
	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
	newlyEntries: NewlyEntry[];
}

const List: FC<Readonly<ElementParam>> = async ({ pagePathAbsoluteUrl, page, totalPage, entries, entryCountOfCategoryList, newlyEntries }) => (
	<html lang="ja">
		<head>
			<meta name="viewport" content="width=device-width,initial-scale=1" />
			<meta name="text-scale" content="scale" />

			{page !== 1 ? (
				<title>
					富永日記帳：{entries.at(-1)?.registedAt.format('YYYY年M月D日')}〜{entries.at(0)?.registedAt.format('YYYY年M月D日')}の記事一覧
				</title>
			) : (
				<title>富永日記帳</title>
			)}

			<link rel="stylesheet" href="/style/blog.css" />
			<link rel="stylesheet" href="/style/layout_full.css" title="通常表示" />
			<link rel="alternate stylesheet" href="/style/layout_reader.css" title="リーダー表示" />
			<link rel="stylesheet" href="/style/layout_reader.css" media="print" />

			<link rel="alternate" href="/feed" type="application/atom+xml" title="「富永日記帳」の新着フィード" />

			{page > 1 ? <link rel="prev" href={page === 2 ? '/' : `/list/${page - 1}`} title="新しい記事" /> : undefined}
			{page < totalPage ? <link rel="next" href={`/list/${page + 1}`} title="古い記事" /> : undefined}

			<script src="/script/blog.mjs" type="module"></script>
			<script src="https://analytics.w0s.jp/matomo.js" async></script>
			<script src="/script/analytics.js" defer></script>
		</head>
		<body>
			<div class="l-page">
				<PageHeader pagePathAbsoluteUrl={pagePathAbsoluteUrl} heading={true} />

				<main id="content" class="l-content">
					<ContentHeader>
						<ListPageNav page={page} totalPage={totalPage} />
					</ContentHeader>
					<ContentMain>
						<EntryList type="list" entries={entries} />
					</ContentMain>
					<ContentFooter>
						<ListPageNav page={page} totalPage={totalPage} />
					</ContentFooter>
				</main>

				<PageSidebar entryCountOfCategoryList={entryCountOfCategoryList} newlyEntries={newlyEntries} />

				<PageFooter />
			</div>
		</body>
	</html>
);

const getElement = (params: Readonly<ElementParam>): JSX.Element => (
	<List
		pagePathAbsoluteUrl={params.pagePathAbsoluteUrl}
		page={params.page}
		totalPage={params.totalPage}
		entries={params.entries}
		entryCountOfCategoryList={params.entryCountOfCategoryList}
		newlyEntries={params.newlyEntries}
	/>
);

export default List;
export { getElement };
