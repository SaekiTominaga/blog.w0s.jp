import type { FC } from 'hono/jsx';
import HeaderSearch from '../../components/HeaderSearch.tsx';
import HeaderSite from '../../components/HeaderSite.tsx';
import LinkButton from '../../components/inline/LinkButton.tsx';

const PageHeader: FC<{ pagePathAbsoluteUrl: string; heading?: boolean }> = async ({ pagePathAbsoluteUrl, heading = false }) => (
	<header id="header" class="l-header">
		<div class="l-header__site">
			<HeaderSite pagePath={pagePathAbsoluteUrl} heading={heading} siteName="富永日記帳" summary="ウェブ技術や東急電車、久米田康治作品の話を中心としたブログ" />
		</div>
		<div class="l-header__utility">
			<div class="l-header__feed">
				<LinkButton type="feed" linkHref="/feed" linkType="application/atom+xml" iconFilename="feed.svg">
					新着フィード
				</LinkButton>
			</div>
			<search class="l-header__search" role="search" aria-label="サイト">
				<HeaderSearch action="https://w0s.jp/search" caption="サイト内検索" />
			</search>
		</div>
	</header>
);

export default PageHeader;
