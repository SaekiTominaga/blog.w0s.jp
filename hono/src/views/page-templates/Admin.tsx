import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';
import type { Category, ProcessResult, RegistEntry } from '../../../@types/view.d.ts';
import type { RequestQuery } from '../../validator/admin.ts';
import FormControls from '../components/FormControls.tsx';
import FormEntrySummary from '../components/FormEntrySummary.tsx';
import FormErrors from '../components/FormErrors.tsx';
import FormResults from '../components/FormResults.tsx';
import Heading from '../components/Heading.tsx';
import FormCheckbox from '../components/inline/FormCheckbox.tsx';
import FormResultMark from '../components/inline/FormResultMark.tsx';
import FormText from '../components/inline/FormText.tsx';
import FormTextarea from '../components/inline/FormTextarea.tsx';
import Submit from '../components/inline/Submit.tsx';
import Table from '../components/Table.tsx';
import Title from '../components/Title.tsx';
import ContentHeader from '../layouts/content/Header.tsx';
import ContentMain from '../layouts/content/Main.tsx';
import PageFooter from '../layouts/page/Footer.tsx';
import PageHeader from '../layouts/page/Header.tsx';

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
							<Heading headingLevel={2}>記事選択</Heading>

							<FormErrors messages={selectValidates} />

							<form action="/admin/#select" class="c-stack">
								<FormControls>
									<p>
										<FormText
											name="social-tag"
											type="number"
											value={String(requestQuery?.id ?? latestId)}
											min={1}
											max={latestId}
											required={true}
											label="記事 ID"
											jsClass={['js-entry-summary']}
											data-size="3"
											data-output="js-idselect-entry"
										/>
									</p>
									<p>
										<Submit>選択</Submit>
									</p>
								</FormControls>

								<FormEntrySummary templateId="js-idselect-entry" />
							</form>
						</section>

						<section id="post">
							<Heading headingLevel={2}>記事投稿</Heading>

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
												<FormControls size="full">
													<FormText name="title" value={entryData?.title} id="fc-title" required={true} jsClass={['js-convert-trim']} />
												</FormControls>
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
												<FormControls size="full">
													<FormText name="description" value={entryData?.description} id="fc-description" jsClass={['js-convert-trim']} />
												</FormControls>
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
												<FormControls size="full">
													<FormTextarea name="message" required={true} rows={10} id="fc-message" jsClass={['js-convert-trim']}>
														{entryData?.message}
													</FormTextarea>
												</FormControls>
												<div class="p-post-preview">
													<ul class="p-post-preview__messages" lang="en">
														<template id="js-markdown-messages">
															<li>
																<span>
																	<FormResultMark type="info" jsClass="js-info" />
																	<FormResultMark type="warning" jsClass="js-warning" />
																</span>
																<span>
																	<span class="js-line"></span>:<span class="js-column"></span>
																</span>
																<span>
																	<span class="js-reason"></span>
																</span>
																<span>
																	<a class="js-rule-id"></a>
																</span>
															</li>
														</template>
													</ul>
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
													<FormControls type="checkbox">
														{categories.map(async (category) => (
															<FormCheckbox label={category.name} name="category" value={category.id} checked={entryData?.categoryIds?.includes(category.id)} />
														))}
													</FormControls>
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
												<FormControls type="radiogroup" aria-labelledby="label-image">
													<template id="js-select-image" data-selected={entryData?.imageInternal ?? entryData?.imageExternal?.toString()}>
														<li>
															<label class="p-post-select-image">
																<input type="radio" name="image" value="" data-image-width data-image-height />
																<img src="" alt="" width="" height="" />
																<span class="p-post-select-image__meta">
																	<span class="js-image-dimensions"></span>
																	<code class="js-image-path"></code>
																</span>
															</label>
														</li>
													</template>
												</FormControls>

												<FormControls>
													<FormText type="number" name="image-width" value="" min={1} readonly={true} label="幅" id="fc-image-width" data-size="4" />
													<FormText type="number" name="image-height" value="" min={1} readonly={true} label="高さ" id="fc-image-height" data-size="4" />
												</FormControls>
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
												<FormControls>
													<FormText
														name="relation"
														value={entryData?.relationIds?.join(',')}
														pattern="[1-9]{1}[0-9]*(,[1-9]{1}[0-9]*)*"
														title="記事 ID のカンマ区切り"
														note="カンマ区切り"
														id="fc-relation"
														jsClass={['js-convert-trim', 'js-entry-summary-load']}
														data-size="20"
														data-output="js-relation-entry"
													/>
												</FormControls>

												<FormEntrySummary templateId="js-relation-entry" />
											</div>
										</fieldset>
									</div>
									<div class="p-form-grid__group">
										<fieldset>
											<legend class="p-form-grid__legend">公開</legend>
											<div class="p-form-grid__contents">
												<FormControls>
													<FormCheckbox
														label="公開状態"
														name="public"
														value="1"
														checked={entryData?.public}
														jsClass={['js-disabled-control']}
														data-targets="fc-external"
													/>
												</FormControls>
											</div>
										</fieldset>
									</div>
									{entrySubmitMode === 'update' ? (
										<div class="p-form-grid__group">
											<fieldset>
												<legend class="p-form-grid__legend">更新時の処理</legend>
												<div class="p-form-grid__contents">
													<FormControls>
														<FormCheckbox label="更新日時を変更" name="timestamp" value="1" checked={entryData?.timestampUpdate} />
													</FormControls>
												</div>
											</fieldset>
										</div>
									) : (
										<div class="p-form-grid__group">
											<fieldset id="fc-external" disabled>
												<legend class="p-form-grid__legend">外部サービス</legend>
												<div class="p-form-grid__contents">
													<FormControls>
														<FormCheckbox
															label="ソーシャルサービスへ投稿"
															name="social"
															value="1"
															checked={entryData?.social}
															jsClass={['js-disabled-control']}
															data-targets="fc-social-tag"
														/>
													</FormControls>
													<FormControls>
														<FormText
															name="social-tag"
															value={entryData?.socialTags?.join(',')}
															disabled={true}
															pattern="#[^ ]+(, ?#[^ ]+)*"
															title="ハッシュタグのカンマ区切り"
															label="ハッシュタグ"
															note="カンマ区切り"
															id="fc-social-tag"
															jsClass={['js-convert-trim']}
															data-size="20"
														/>
													</FormControls>
												</div>
											</fieldset>
										</div>
									)}
								</div>

								<FormControls type="submit">
									<p>
										<Submit>{entrySubmitMode === 'update' ? <>修正実行</> : <>新規追加</>}</Submit>
									</p>
								</FormControls>
							</form>
						</section>

						<section id="media">
							<Heading headingLevel={2}>メディア登録</Heading>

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
												<FormControls>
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
												</FormControls>
												<FormControls>
													<ul class="p-image-preview">
														<template id="image-preview">
															<li>
																<output for="fc-media">
																	<code>{'${name}'}</code> (<data value={'${size}'}>{'${size}'} byte</data>) はプレビューできません。
																</output>
															</li>
														</template>
													</ul>
												</FormControls>
											</div>
										</fieldset>
									</div>
								</div>

								<FormControls type="submit">
									<p>
										<Submit>アップロード</Submit>
									</p>
								</FormControls>
							</form>

							<FormResults templateId="js-media-result" />
						</section>

						<section id="clear">
							<Heading headingLevel={2}>キャッシュクリア</Heading>

							<form method="post" class="c-stack" id="js-clear-form">
								<FormControls type="submit">
									<p>
										<Submit>クリア</Submit>
									</p>
								</FormControls>
							</form>

							<FormResults templateId="js-clear-result" />
						</section>

						<section>
							<Heading headingLevel={2}>独自構文</Heading>

							<Table>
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
							</Table>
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
