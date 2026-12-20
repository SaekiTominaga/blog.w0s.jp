import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';
import type { RequestQuery } from '../../validator/admin.ts';
import type { Category, ProcessResult, RegistEntry } from '../../../@types/view.js';
import Title from '../components/Title.tsx';
import ContentHeader from '../layouts/content/Header.tsx';
import ContentMain from '../layouts/content/Main.tsx';
import PageFooter from '../layouts/page/Footer.tsx';
import PageHeader from '../layouts/page/Header.tsx';
import FormErrors from '../components/FormErrors.tsx';
import FormResults from '../components/FormResults.tsx';

interface ElementParam {
	pagePathAbsoluteUrl: string; // U+002F (/) から始まるパス絶対 URL
	requestQuery: RequestQuery | undefined;
	entryData: RegistEntry | undefined;
	entrySubmitMode: 'insert' | 'update' | undefined;
	selectValidates: string[];
	postValidates: string[];
	postResults: ProcessResult[];
	latestId: number;
	categoryMaster: Map<string, Category[]>;
}

const Page: FC<Readonly<ElementParam>> = async ({
	pagePathAbsoluteUrl,
	requestQuery,
	entryData,
	entrySubmitMode,
	selectValidates,
	postValidates,
	postResults,
	latestId,
	categoryMaster,
}) => (
	<html lang="ja">
		<head>
			<meta name="viewport" content="width=device-width,initial-scale=1" />
			<meta name="text-scale" content="scale" />

			<title>富永日記帳：記事投稿</title>

			<link rel="stylesheet" href="/style/admin.css" />
			<link rel="stylesheet" href="/style/layout_full.css" title="通常表示" />
			<link rel="alternate stylesheet" href="/style/layout_reader.css" title="リーダー表示" />
			<link rel="stylesheet" href="/style/layout_reader.css" media="print" />

			<script src="/script/admin.mjs" type="module"></script>
		</head>
		<body>
			<div class="l-page">
				<PageHeader pagePathAbsoluteUrl={pagePathAbsoluteUrl} />

				<main id="content" class="l-content">
					<ContentHeader>
						<Title>記事投稿</Title>

						<p>
							<a href="/admin/">新規記事投稿</a>
						</p>
					</ContentHeader>
					<ContentMain>
						<section id="select">
							<div class="p-hdg">
								<h2>記事選択</h2>
							</div>

							<FormErrors messages={selectValidates} />

							<form action="/admin/#select" class="c-stack">
								<div class="c-form-controls">
									<p>
										<label class="c-label -input">
											<span class="c-label__text">記事 ID</span>
											<input
												type="number"
												class="c-input js-entry-summary"
												id="fc-idselect"
												name="id"
												value={requestQuery?.id ?? latestId}
												min="1"
												max={latestId}
												required
												data-size="3"
												data-output="js-idselect-entry"
											/>
										</label>
									</p>
									<p>
										<button class="c-submit">選択</button>
									</p>
								</div>

								<ul class="p-form-entry-summary" hidden>
									<template id="js-idselect-entry">
										<li>
											<a class="js-anchor"></a>（<span class="js-registed"></span>）
										</li>
									</template>
								</ul>
							</form>
						</section>

						<section id="post">
							<div class="p-hdg">
								<h2>記事投稿</h2>
							</div>

							<form
								action="/admin/post#post"
								method="post"
								class="c-stack js-form-beforeunload-confirm js-submit-overlay"
								data-overlayed-by="form-submit-overlay"
							>
								<FormErrors messages={postValidates} />

								<FormResults results={postResults} />

								<p>
									<input type="hidden" name="id" value={requestQuery?.id ?? entryData?.id} />
								</p>

								<div class="p-form-grid">
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">
												<label for="fc-title" class="c-label">
													題名 <strong class="c-label-icon -required">必須</strong>
												</label>
											</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<input class="c-input -full js-convert-trim" name="title" value={entryData?.title} id="fc-title" required />
												</div>
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">
												<label for="fc-description" class="c-label">
													概要
												</label>
											</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<input class="c-input -full js-convert-trim" name="description" value={entryData?.description} id="fc-description" />
												</div>
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">
												<label for="fc-message" class="c-label">
													本文 <strong class="c-label-icon -required">必須</strong>
												</label>
											</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<textarea class="c-textarea js-convert-trim" name="message" id="fc-message" required style="--_block-size: 10lh">
														{entryData?.message}
													</textarea>
												</div>
												<div class="p-post-preview">
													<table class="p-post-preview__messages" lang="en">
														<tbody>
															<template id="js-markdown-messages">
																<tr>
																	<td class="u-cell -center">
																		<span class="c-form-result-mark -info js-info">⚠</span>
																		<span class="c-form-result-mark -warning js-warning">❌</span>
																	</td>
																	<td>
																		<span class="js-line"></span>:<span class="js-column"></span>
																	</td>
																	<td>
																		<span class="js-reason"></span>
																	</td>
																	<td>
																		<a class="js-rule-id"></a>
																	</td>
																</tr>
															</template>
														</tbody>
													</table>
													<div class="p-post-preview__preview">
														<article aria-label="本文プレビュー" class="l-entry">
															<template id="js-preview">
																<div class="l-entry-body"></div>
															</template>
														</article>
													</div>
												</div>
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">カテゴリ</legend>
											<div class="p-form-grid__contents">
												{[...categoryMaster].map(async ([_categoryGroupName, categories]) => (
													<div class="c-form-controls -checkbox">
														{categories.map(async (category) => (
															<label class="c-label -check">
																<input type="checkbox" name="category" value={category.id} checked={entryData?.categoryIds?.includes(category.id)} />
																<span class="c-label__text">{category.name}</span>
															</label>
														))}
													</div>
												))}
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend" id="label-image">
												画像
											</legend>
											<div class="p-form-grid__contents">
												<ul class="c-form-controls" role="radiogroup" aria-labelledby="label-image">
													<template id="js-select-image" data-selected={entryData?.imageInternal ?? entryData?.imageExternal?.toString()}>
														<li>
															<label class="p-post-select-image">
																<input type="radio" name="image" value="" data-image-width data-image-height />
																<img src="" alt="" width="" height="" />
																<div class="p-post-select-image__meta">
																	<p>
																		<span class="js-image-dimensions"></span>
																	</p>
																	<p>
																		<code class="js-image-path"></code>
																	</p>
																</div>
															</label>
														</li>
													</template>
												</ul>

												<div class="c-form-controls">
													<label>
														幅 <input class="c-input" type="number" name="image-width" min="1" readonly id="fc-image-width" data-size="4" />
													</label>
													<label>
														高さ <input class="c-input" type="number" name="image-height" min="1" readonly id="fc-image-height" data-size="4" />
													</label>
												</div>
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">
												<label for="fc-relation" class="c-label">
													関連記事
												</label>
											</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<span>
														<input
															id="fc-relation"
															class="c-input js-convert-trim js-entry-summary-load"
															name="relation"
															value={entryData?.relationIds?.join(',')}
															pattern="[1-9]{1}[0-9]*(,[1-9]{1}[0-9]*)*"
															title="記事 ID のカンマ区切り"
															data-size="20"
															data-output="js-relation-entry"
														/>
														<small>（カンマ区切り）</small>
													</span>
												</div>

												<ul class="p-form-entry-summary" hidden>
													<template id="js-relation-entry">
														<li>
															<a class="js-anchor"></a>（<span class="js-registed"></span>）
														</li>
													</template>
												</ul>
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">公開</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<label class="c-label -check">
														<input type="checkbox" name="public" value="1" class="js-disabled-control" data-targets="fc-external" checked={entryData?.public} />
														<span class="c-label__text">公開状態</span>
													</label>
												</div>
											</div>
										</fieldset>
									</div>
									{entrySubmitMode === 'update' ? (
										<div class="p-form-grid__group">
											<fieldset>
												<legend class="p-form-grid__legend">更新時の処理</legend>
												<div class="p-form-grid__contents">
													<div class="c-form-controls">
														<label class="c-label -check">
															<input type="checkbox" name="timestamp" value="1" checked={entryData?.timestampUpdate} />
															<span class="c-label__text">更新日時を変更</span>
														</label>
													</div>
												</div>
											</fieldset>
										</div>
									) : (
										<div class="p-form-grid__group">
											<fieldset id="fc-external" disabled>
												<legend class="p-form-grid__legend">外部サービス</legend>
												<div class="p-form-grid__contents">
													<div class="c-form-controls">
														<label class="c-label -check">
															<input
																type="checkbox"
																name="social"
																value="1"
																checked={entryData?.social}
																class="js-disabled-control"
																data-targets="fc-social-tag"
															/>
															<span class="c-label__text">ソーシャルサービスへ投稿</span>
														</label>
													</div>
													<div class="c-form-controls">
														<label class="c-label -input">
															<span class="c-label__text">ハッシュタグ</span>
															<input
																id="fc-social-tag"
																class="c-input js-convert-trim"
																name="social-tag"
																value={entryData?.socialTags?.join(',')}
																pattern="#[^ ]+(, ?#[^ ]+)*"
																title="ハッシュタグのカンマ区切り"
																disabled
																data-size="20"
															/>
															<small>（カンマ区切り）</small>
														</label>
													</div>
												</div>
											</fieldset>
										</div>
									)}
								</div>

								<div class="c-form-controls -submit">
									<p>
										<button class="c-submit">{entrySubmitMode === 'update' ? <>修正実行</> : <>新規追加</>}</button>
									</p>
								</div>
							</form>
						</section>

						<section id="media">
							<div class="p-hdg">
								<h2>メディア登録</h2>
							</div>

							<form method="post" enctype="multipart/form-data" class="c-stack" id="js-media-form">
								<div class="p-form-grid">
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">
												<label for="fc-media" class="c-label">
													ファイル
												</label>
											</legend>
											<div class="p-form-grid__contents">
												<div class="c-form-controls">
													<p>
														<input
															type="file"
															class="c-input-file js-input-file-preview"
															id="fc-media"
															name="files"
															accept="image/*,video/*"
															required
															multiple
															data-preview="image-preview"
														/>
													</p>
													<p>
														<label class="c-label -check">
															<input type="checkbox" name="overwrite" />
															<span class="c-label__text">上書き許可</span>
														</label>
													</p>
												</div>
												<div class="c-form-controls">
													<ul class="p-image-preview">
														<template id="image-preview">
															<li>
																<output for="fc-media">
																	<code>{'${name}'}</code> (<data value={'${size}'}>{'${size}'} byte</data>) はプレビューできません。
																</output>
															</li>
														</template>
													</ul>
												</div>
											</div>
										</fieldset>
									</div>
								</div>

								<div class="c-form-controls -submit">
									<p>
										<button class="c-submit">アップロード</button>
									</p>
								</div>
							</form>

							<FormResults templateId="js-media-result" />
						</section>

						<section id="clear">
							<div class="p-hdg">
								<h2>キャッシュクリア</h2>
							</div>

							<form method="post" class="c-stack" id="js-clear-form">
								<div class="c-form-controls -submit">
									<p>
										<button class="c-submit">クリア</button>
									</p>
								</div>
							</form>

							<FormResults templateId="js-clear-result" />
						</section>

						<section>
							<div class="p-hdg">
								<h2>独自構文</h2>
							</div>

							<table class="p-table">
								<thead>
									<tr>
										<th scope="col">種類</th>
										<th scope="col">構文</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th scope="row">注釈</th>
										<td>
											<pre>
												<code>
													note:<b class="u-red">␣</b>
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">追記</th>
										<td>
											<pre>
												<code>
													+YYYY-MM-DD:<b class="u-red">␣</b>
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">画像、動画</th>
										<td>
											<pre>
												<code>
													@ファイル名:<b class="u-red">␣</b>キャプション<b class="u-red">␣</b>&lt;幅x高さ<b class="u-red">?</b>&gt;
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">YouTube 動画</th>
										<td>
											<pre>
												<code>
													@youtube:<b class="u-red">␣</b>ID<b class="u-red">␣</b>キャプション<b class="u-red">␣</b>&lt;幅x高さ<b class="u-red">?</b>
													<b class="u-red">␣</b>開始秒(-終了秒<b class="u-red">?</b>)s<b class="u-red">?</b>&gt;
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">Amazon 商品</th>
										<td>
											<pre>
												<code>
													@amazon:<b class="u-red">␣</b>ASIN<b class="u-red">␣</b>商品タイトル<b class="u-red">␣</b>&lt;画像ID<b class="u-red">?</b>
													<b class="u-red">␣</b>幅x高さ<b class="u-red">?</b>&gt;
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">
											記述リスト（<code>dl</code>）
										</th>
										<td>
											<pre>
												<code>
													定義語 :<b class="u-red">␣</b>説明文
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">引用の「中略」</th>
										<td>
											<pre>
												<code>&gt;~</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">出典のURI、言語、タイトル</th>
										<td>
											<pre>
												<code>
													&gt;-<b class="u-red">␣</b>?
												</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">
											表見出しセル（<code>th[scope=row]</code>）
										</th>
										<td>
											<pre>
												<code>|~</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">汎用ボックス</th>
										<td>
											<pre>
												<code>:::normal :::</code>
											</pre>
										</td>
									</tr>
								</tbody>
								<tbody>
									<tr>
										<th scope="row">
											記事リンク（<code>a</code>）
										</th>
										<td>
											<pre>
												<code>[リンク名](記事 ID)</code>
											</pre>
										</td>
									</tr>
									<tr>
										<th scope="row">
											記事内リンク（<code>a</code>）
										</th>
										<td>
											<pre>
												<code>[リンク名](#section-N)</code>
											</pre>
										</td>
									</tr>
								</tbody>
							</table>
						</section>

						<dialog
							class="p-dialog-overlay"
							id="form-submit-overlay"
							aria-labelledby="form-submit-overlay-message"
							aria-describedby="form-submit-overlay-message"
						>
							<p id="form-submit-overlay-message">送信中</p>
						</dialog>
					</ContentMain>
				</main>

				<PageFooter />
			</div>
		</body>
	</html>
);

const getElement = (params: Readonly<ElementParam>): JSX.Element => (
	<Page
		pagePathAbsoluteUrl={params.pagePathAbsoluteUrl}
		requestQuery={params.requestQuery}
		entryData={params.entryData}
		entrySubmitMode={params.entrySubmitMode}
		selectValidates={params.selectValidates}
		postValidates={params.postValidates}
		postResults={params.postResults}
		latestId={params.latestId}
		categoryMaster={params.categoryMaster}
	/>
);

export default Page;
export { getElement };
