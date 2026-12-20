import type { FC } from 'hono/jsx';
import LinkButton from '../../components/LinkButton.tsx';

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
							<p class="c-search">
								<input type="hidden" name="site" value="blog" />
								<select name="engine" class="c-search__engine js-search-engine" title="検索エンジン" data-storage-key="search-engine">
									<button>
										<selectedcontent></selectedcontent>
									</button>
									<option value="google">
										<span class="c-search__content">
											<img src="/image/icon/google.png" alt="" width="16" height="16" />
											<span class="c-search__content-text">Google</span>
										</span>
									</option>
									<option value="bing">
										<span class="c-search__content">
											<img src="/image/icon/bing.png" alt="" width="16" height="16" />
											<span class="c-search__content-text">Bing</span>
										</span>
									</option>
									<option value="yahoo">
										<span class="c-search__content">
											<img src="/image/icon/yahoo.png" alt="" width="16" height="16" />
											<span class="c-search__content-text">Yahoo! JAPAN</span>
										</span>
									</option>
									<option value="ddg">
										<span class="c-search__content">
											<img src="/image/icon/duckduckgo.svg" alt="" width="16" height="16" />
											<span class="c-search__content-text">DuckDuckGo</span>
										</span>
									</option>
								</select>
								<input type="search" name="q" required title="キーワード" class="c-search__query" />
								<button class="c-search__submit">
									<svg role="img" aria-labelledby="header-search-button">
										<title id="header-search-button">検索</title>
										<use href="/image/icon/search.svg#icon"></use>
									</svg>
								</button>
							</p>
						</div>
					</fieldset>
				</form>
			</search>
		</div>
	</header>
);

export default PageHeader;
