import type { FC } from 'hono/jsx';
import LinkButton from '../../components/inline/LinkButton.tsx';
import Search from '../../components/Search.tsx';

const PageHeader: FC<{ pagePathAbsoluteUrl: string; heading?: boolean }> = async ({ pagePathAbsoluteUrl, heading = false }) => (
	<header id="header" class="l-header">
		<div class="l-header__site">
			{heading ? (
				<hgroup class="p-header-site">
					<h1 class="p-header-site__name">
						<a href={pagePathAbsoluteUrl !== '/' ? '/' : undefined}>富永日記帳</a>
					</h1>
					<p class="p-header-site__summary">ウェブ技術や東急電車、久米田康治作品の話を中心としたブログ</p>
				</hgroup>
			) : (
				<div class="p-header-site">
					<div class="p-header-site__name">
						<a href="/">富永日記帳</a>
					</div>
					<p class="p-header-site__summary">ウェブ技術や東急電車、久米田康治作品の話を中心としたブログ</p>
				</div>
			)}
		</div>
		<div class="l-header__utility">
			<div class="l-header__feed">
				<LinkButton type="feed" linkHref="/feed" linkType="application/atom+xml" iconFilename="feed.svg">
					新着フィード
				</LinkButton>
			</div>
			<search class="l-header__search" role="search" aria-label="サイト">
				<form action="https://w0s.jp/search" class="p-header-search">
					<fieldset>
						<legend class="p-header-search__legend">サイト内検索</legend>
						<div class="p-header-search__ctrl">
							<Search />
						</div>
					</fieldset>
				</form>
			</search>
		</div>
	</header>
);

export default PageHeader;
