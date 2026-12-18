import { raw } from 'hono/html';
import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';
import type { Entry, NewlyEntry, StructuredData } from '../../../@types/view.js';
import type { EntryCountOfCategory } from '../../util/Sidebar.ts';
import EntryMeta from '../components/EntryMeta.tsx';
import ContentMain from '../layouts/content/Main.tsx';
import PageFooter from '../layouts/page/Footer.tsx';
import PageHeader from '../layouts/page/Header.tsx';
import PageSidebar from '../layouts/page/Sidebar.tsx';

interface ElementParam {
	pagePathAbsoluteUrl: string; // U+002F (/) から始まるパス絶対 URL
	entryId: number;
	structuredData: StructuredData;
	jsonLd: object;

	message: string;

	categoryNames: string[];
	categoryFileNames: string | undefined;
	relations: Entry[];

	entryCountOfCategoryList: Map<string, EntryCountOfCategory[]>;
	newlyEntries: NewlyEntry[];
}

const Category: FC<Readonly<ElementParam>> = async ({
	pagePathAbsoluteUrl,
	entryId,
	structuredData,
	jsonLd,
	message,
	categoryNames,
	categoryFileNames,
	relations,
	entryCountOfCategoryList,
	newlyEntries,
}) => (
	<html lang="ja">
		<head>
			<meta name="viewport" content="width=device-width,initial-scale=1" />
			<meta name="text-scale" content="scale" />

			<title>{structuredData.title}</title>

			<link rel="stylesheet" href="/style/blog.css" />
			<link rel="stylesheet" href="/style/layout_full.css" title="通常表示" />
			<link rel="alternate stylesheet" href="/style/layout_reader.css" title="リーダー表示" />
			<link rel="stylesheet" href="/style/layout_reader.css" media="print" />

			<link rel="alternate" href="/feed" type="application/atom+xml" title="「富永日記帳」の新着フィード" />

			<script src="/script/blog.mjs" type="module"></script>
			<script src="https://analytics.w0s.jp/matomo.js" async></script>
			<script src="/script/analytics.js" defer></script>

			<script type="application/ld+json">{raw(JSON.stringify(jsonLd, undefined, '\t'))}</script>

			{structuredData.description !== undefined ? <meta name="description" content={structuredData.description} /> : undefined}
			{structuredData.image !== undefined ? (
				<>
					<meta property="og:title" content={structuredData.title} />
					<meta property="og:type" content="article" />
					<meta property="og:image" content={structuredData.image.url.toString()} />
					{structuredData.image.width !== undefined && structuredData.image.height !== undefined ? (
						<>
							<meta property="og:image:width" content={String(structuredData.image.width)} />
							<meta property="og:image:height" content={String(structuredData.image.height)} />
						</>
					) : undefined}
					<meta property="og:url" content={`https://blog.w0s.jp/entry/${entryId}`} />
					<meta property="og:locale" content="ja_JP" />
					<meta property="og:site_name" content="富永日記帳" />
					{structuredData.description !== undefined ? <meta property="og:description" content={structuredData.description} /> : undefined}
				</>
			) : undefined}
		</head>
		<body>
			<div class="l-page">
				<PageHeader pagePathAbsoluteUrl={pagePathAbsoluteUrl} />

				<main id="content" class="l-content">
					<ContentMain>
						<article class="l-entry">
							<header class="l-entry-header">
								<div class="l-entry-header__title">
									<h1 class="p-entry-title">{raw(structuredData.titleMarked)}</h1>
								</div>

								<div class="l-entry-header__meta">
									<EntryMeta registedAt={structuredData.datePublished} updatedAt={structuredData.dateModified} />
								</div>
							</header>

							<div class="l-entry-body">{raw(message)}</div>

							<footer class="l-entry-footer">
								{categoryNames.length > 0 ? (
									<div class="l-entry-footer__category">
										<section class="p-entry-category">
											<h2 class="p-entry-category__hdg">カテゴリー</h2>

											<ul class="p-entry-category__list">
												{categoryNames.map(async (categoryName) => (
													<li>
														<a href={`/category/${encodeURI(categoryName)}`} rel="tag">
															{categoryName}
														</a>
													</li>
												))}
											</ul>
										</section>
									</div>
								) : undefined}

								<div class="l-entry-footer__action">
									<section class="p-entry-action">
										<p>
											<a href="/feed" type="application/atom+xml" class="c-button -feed">
												<img src="/image/icon/feed.svg" alt="" width="16" height="16" class="c-button__icon" />
												<span class="c-button__text">新着フィード</span>
											</a>
										</p>
										<p>
											<a href="https://github.com/SaekiTominaga/blog.w0s.jp/issues/new/choose" rel="external" class="c-button -github">
												<img src="/image/icon/github.svg" alt="GitHub" width="16" height="16" class="c-button__icon" />
												<span class="c-button__text">
													コメント <small>(Issue)</small>
												</span>
											</a>
										</p>
									</section>
								</div>

								{relations.length > 0 ? (
									<div class="l-entry-footer__relation">
										<section class="p-entry-relation">
											<h2 class="p-entry-relation__hdg">関連記事</h2>

											<ul class="p-entry-relation__list">
												{relations.map(async (relation) => (
													<li>
														<div class="p-entry-relation-item">
															<a href={String(relation.id)}>
																<span class="p-entry-relation-item__thumb">
																	{relation.image !== undefined ? (
																		<img
																			src={relation.image.src1x}
																			srcset={relation.image.src2x !== undefined ? `${relation.image.src2x} 2x` : undefined}
																			alt=""
																			width={relation.image.width}
																			height={relation.image.height}
																		/>
																	) : (
																		<img src="/image/noimage.svg" alt="" width="180" height="120" />
																	)}
																</span>
																<span class="p-entry-relation-item__title">{raw(relation.title)}</span>
															</a>
															<div class="p-entry-relation-item__meta">
																<time datetime={relation.registedAt.format('YYYY-MM-DDTHH:mm:ssZ')}>{relation.registedAt.format('YYYY年M月D日')}</time>
															</div>
														</div>
													</li>
												))}
											</ul>
										</section>
									</div>
								) : undefined}
							</footer>
						</article>
					</ContentMain>
				</main>

				<PageSidebar entryCountOfCategoryList={entryCountOfCategoryList} newlyEntries={newlyEntries} />

				{categoryFileNames === 'railway' ? (
					<div id="cm" class="l-cm">
						<aside class="c-box" aria-labelledby="landmark-cm-label">
							<h2 class="c-box__hdg" id="landmark-cm-label">
								著書の紹介
							</h2>

							<div class="c-grid -wide">
								<div class="c-grid__item">
									<section class="p-book-item">
										<div class="p-book-item__inner">
											<div class="p-book-item__text">
												<h3 class="p-book-item__title" id="cm-9000-hdg">
													<cite>私鉄車両ディテールガイド　東急9000系・1000系・2000系</cite>
												</h3>
												<p class="p-book-item__summary">
													<b>イカロス・ムック、2025年11月発売</b>
												</p>
												<div class="p-book-item__details">
													<p>東急9000系、1000系、2000系のデビュー以来の動向、形態分類、設計者インタビューなどを担当しました。</p>
												</div>
												<p class="p-book-item__link">
													<a
														href="https://www.amazon.co.jp/dp/4802216769?tag=w0s.jp-22&amp;linkCode=ogi&amp;th=1&amp;psc=1"
														rel="external"
														id="cm-9000-link"
														aria-labelledby="cm-9000-link cm-9000-hdg"
													>
														Amazon 商品ページ
													</a>
												</p>
											</div>
											<figure class="p-book-item__image">
												<img
													src="https://m.media-amazon.com/images/I/811MJUZeFoL._SL160_.jpg"
													srcset="https://m.media-amazon.com/images/I/811MJUZeFoL._SL320_.jpg 2x"
													alt="表紙: 上部に黒文字で書名、下部に赤帯を巻いた9000系の先頭部写真"
													width="115"
													height="160"
													loading="lazy"
												/>
											</figure>
										</div>
									</section>
								</div>
								<div class="c-grid__item">
									<section class="p-book-item">
										<div class="p-book-item__inner">
											<div class="p-book-item__text">
												<h3 class="p-book-item__title" id="cm-tamagawa-hdg">
													<cite>公文書と統計資料でたどる玉川電気鉄道狭軌時代の車両</cite>
												</h3>
												<p class="p-book-item__summary">
													<b>自費出版、2024年12月発売</b>
												</p>
												<div class="p-book-item__details">
													<p>資料や写真が少なく謎に包まれている玉川電気鉄道の狭軌時代の車両について、公文書や統計資料などをもとに解明を試みました。</p>
												</div>
												<p class="p-book-item__link">
													<a href="https://w0s.jp/tokyu/book/tamagawa1067" id="cm-tamagawa-link" aria-labelledby="cm-tamagawa-link cm-tamagawa-hdg">
														紹介ページ
													</a>
												</p>
											</div>
											<figure class="p-book-item__image">
												<picture>
													<img
														src="/image/book/tamagawa1067_cover.jpg@d=160x160;q=60.avif"
														srcset="/image/book/tamagawa1067_cover.jpg@d=320x320;q=30.avif 2x"
														alt="表紙: クリーム色の背景に縦書きの書名、左下に公文書の本文（一部分）と青焼き図面の写真が1枚ずつ"
														width="112"
														height="160"
														crossorigin=""
														loading="lazy"
													/>
												</picture>
											</figure>
										</div>
									</section>
								</div>
								<div class="c-grid__item">
									<section class="p-book-item">
										<div class="p-book-item__inner">
											<div class="p-book-item__text">
												<h3 class="p-book-item__title" id="cm-7700-hdg">
													<cite>東急7700系形態分類</cite>
												</h3>
												<p class="p-book-item__summary">
													<b>自費出版、2019年8月発売</b>
												</p>
												<div class="p-book-item__details">
													<p>池上線、東急多摩川線で活躍した東急7700系の形態バリエーションについて、2010年時点の在籍車36両を徹底解析しました。</p>
												</div>
												<p class="p-book-item__link">
													<a href="https://w0s.jp/tokyu/book/7700" id="cm-7700-link" aria-labelledby="cm-7700-link cm-7700-hdg">
														紹介ページ
													</a>
												</p>
											</div>
											<figure class="p-book-item__image">
												<picture>
													<img
														src="/image/book/7700_cover.jpg@d=160x160;q=60.avif"
														srcset="/image/book/7700_cover.jpg@d=320x320;q=30.avif 2x"
														alt="表紙: 上部に赤文字で書名、下部に7700系の正面写真が12枚並んでいる"
														width="114"
														height="160"
														crossorigin=""
														loading="lazy"
													/>
												</picture>
											</figure>
										</div>
									</section>
								</div>
							</div>
						</aside>
					</div>
				) : undefined}

				<PageFooter />
			</div>
		</body>
	</html>
);

const getElement = (params: Readonly<ElementParam>): JSX.Element => (
	<Category
		pagePathAbsoluteUrl={params.pagePathAbsoluteUrl}
		entryId={params.entryId}
		structuredData={params.structuredData}
		jsonLd={params.jsonLd}
		message={params.message}
		categoryNames={params.categoryNames}
		categoryFileNames={params.categoryFileNames}
		relations={params.relations}
		entryCountOfCategoryList={params.entryCountOfCategoryList}
		newlyEntries={params.newlyEntries}
	/>
);

export default Category;
export { getElement };
