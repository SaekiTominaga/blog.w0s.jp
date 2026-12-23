import type { FC } from 'hono/jsx';

const ListPageNav: FC<{ page: number; totalPage: number }> = async ({ page, totalPage }) => (
	<nav class="p-page-nav" aria-label="前後記事">
		{page > 2 ? (
			<a href="/" class="p-page-nav__link -start">
				最新
			</a>
		) : undefined}
		<> </>
		{page > 1 ? (
			<a href={page === 2 ? '/' : `/list/${page - 1}`} rel="prev" class="p-page-nav__link -prev">
				新しい記事{page === 2 ? <>（最新）</> : undefined}
			</a>
		) : undefined}
		<> </>
		{page < totalPage ? (
			<a href={`/list/${page + 1}`} rel="next" class="p-page-nav__link -next">
				古い記事
			</a>
		) : undefined}
	</nav>
);

export default ListPageNav;
