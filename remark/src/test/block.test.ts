import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import Markdown from '../Markdown.ts';
import format from './util/format.ts';

await test('heaging', async (t) => {
	await t.test('h2', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
text

## 見出し2

text
`,
				),
			),
			`
<p>text</p>
<section id="見出し2">
	<div class="entry-hdg">
		<h2>見出し2</h2>
		<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%972" class="c-self-link">§</a></p>
	</div>
	<p>text</p>
</section>
`.trim(),
		);
	});

	await t.test('h3', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
text

## 見出し2

text

### 見出し3

text

## 見出し*2*

text
`,
				),
			),
			`
<p>text</p>
<nav class="entry-toc" aria-labelledby="toc">
	<h2 id="toc" class="entry-toc__hdg">目次</h2>
	<ul class="entry-toc__list">
		<li><a href="#%E8%A6%8B%E5%87%BA%E3%81%972">見出し2</a></li>
		<li>
			<a href="#%E8%A6%8B%E5%87%BA%E3%81%972-1">見出し<em>2</em></a>
		</li>
	</ul>
</nav>
<section id="見出し2">
	<div class="entry-hdg">
		<h2>見出し2</h2>
		<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%972" class="c-self-link">§</a></p>
	</div>
	<p>text</p>
	<section id="見出し3">
		<div class="entry-hdg">
			<h3>見出し3</h3>
			<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%973" class="c-self-link">§</a></p>
		</div>
		<p>text</p>
	</section>
</section>
<section id="見出し2-1">
	<div class="entry-hdg">
		<h2>見出し<em>2</em></h2>
		<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%972-1" class="c-self-link">§</a></p>
	</div>
	<p>text</p>
</section>
`.trim(),
		);
	});

	await t.test('h1', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
# 見出し1

text
`,
				),
			),
			`
<h1>見出し1</h1>
<p>text</p>
`.trim(),
		);
	});

	await t.test('over h6', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
#### 見出し4

##### 見出し5

###### 見出し6

####### 見出し7

text
`,
				),
			),
			`
<h4>見出し4</h4>
<h5>見出し5</h5>
<h6>見出し6</h6>
<p>####### 見出し7</p>
<p>text</p>
`.trim(),
		);
	});

	await t.test('separator', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
## 見出し2

text

### 見出し3

text

###

text

##

text
`,
				),
			),
			`
<section id="見出し2">
	<div class="entry-hdg">
		<h2>見出し2</h2>
		<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%972" class="c-self-link">§</a></p>
	</div>
	<p>text</p>
	<section id="見出し3">
		<div class="entry-hdg">
			<h3>見出し3</h3>
			<p class="entry-hdg__self"><a href="#%E8%A6%8B%E5%87%BA%E3%81%973" class="c-self-link">§</a></p>
		</div>
		<p>text</p>
	</section>
	<hr class="entry-separator" />
	<p>text</p>
</section>
<hr class="entry-separator" />
<p>text</p>
`.trim(),
		);
	});
});

await test('paragraph', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(await format(await markdown.toHtml('text')), '<p>text</p>'.trim());
	});
});

await test('unordered list', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- list1
- list2
`,
				),
			),
			`
<ul class="entry-list">
	<li>list1</li>
	<li>list2</li>
</ul>
`.trim(),
		);
	});

	await t.test('nest', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- list1
- list2
  - list3
`,
				),
			),
			`
<ul class="entry-list">
	<li>list1</li>
	<li>
		list2
		<ul>
			<li>list3</li>
		</ul>
	</li>
</ul>
`.trim(),
		);
	});
});

await test('ordered list', async (t) => {
	await t.test('digit=1', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
1. list1
1. list2
1. list3
1. list4
1. list5
1. list6
1. list7
1. list8
1. list9
`,
				),
			),
			`
<ol class="entry-list-ordered" data-digit="1">
	<li>list1</li>
	<li>list2</li>
	<li>list3</li>
	<li>list4</li>
	<li>list5</li>
	<li>list6</li>
	<li>list7</li>
	<li>list8</li>
	<li>list9</li>
</ol>
`.trim(),
		);
	});

	await t.test('digit=2', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
1. list1
1. list2
1. list3
1. list4
1. list5
1. list6
1. list7
1. list8
1. list9
1. list10
`,
				),
			),
			`
<ol class="entry-list-ordered" data-digit="2">
	<li>list1</li>
	<li>list2</li>
	<li>list3</li>
	<li>list4</li>
	<li>list5</li>
	<li>list6</li>
	<li>list7</li>
	<li>list8</li>
	<li>list9</li>
	<li>list10</li>
</ol>
`.trim(),
		);
	});

	await t.test('start', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
2. list1
3. list2
`,
				),
			),
			`
<ol class="entry-list-ordered" data-digit="1" start="2">
	<li>list1</li>
	<li>list2</li>
</ol>
`.trim(),
		);
	});
});

await test('definition list', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
dt1
: dd1-1

dt*2*
: dd2-1
: dd*2-2*
`,
				),
			),
			`
<dl class="entry-list-description">
	<dt>dt1</dt>
	<dd>dd1-1</dd>
	<dt>dt<em>2</em></dt>
	<dd>dd2-1</dd>
	<dd>dd<em>2-2</em></dd>
</dl>
`.trim(),
		);
	});
});

await test('blockquote', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote1
>
> quote*2*
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote">
		<p>quote1</p>
		<p>quote<em>2</em></p>
	</blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('omit', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote1
>
>~
>
> quote2
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote">
		<p>quote1</p>
		<p><b class="entry-quote__omit">(中略)</b></p>
		<p>quote2</p>
	</blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('omit (non japanese)', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote1
>
>~
>
> quote2
>- ?en
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote" lang="en">
		<p>quote1</p>
		<p><b class="entry-quote__omit" lang="ja">(中略)</b></p>
		<p>quote2</p>
	</blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('meta text', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?引用元
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote"><p>quote</p></blockquote>
	<figcaption class="c-caption -meta"><span class="c-caption__text">引用元</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta lang', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?en
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote" lang="en"><p>quote</p></blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('meta url', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?http://example.com
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote"><p>quote</p></blockquote>
	<figcaption class="c-caption -meta">
		<span class="c-caption__text"><a href="http://example.com" rel="external">http://example.com</a></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta amazon', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?https://www.amazon.co.jp/dp/1111111111
>- ?text
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote"><p>quote</p></blockquote>
	<figcaption class="c-caption -meta">
		<span class="c-caption__text"
			><a href="https://www.amazon.co.jp/dp/1111111111/ref=nosim?tag=w0s.jp-22" rel="external">text</a><small class="c-domain"><img src="/image/icon/amazon.png" alt="(Amazon)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta isbn', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?978-4-06-519981-7
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote" cite="urn:ISBN:978-4-06-519981-7"><p>quote</p></blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('meta isbn (invalid)', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?978-4-06-519981-0
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote"><p>quote</p></blockquote>
</figure>
`.trim(),
		);
	});

	await t.test('meta all', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
> quote
>
>- ?en
>- ?978-4-06-519981-7
>- ?https://www.amazon.co.jp/dp/1111111111
>- ?http://example.com
>- ?*引用*元
`,
				),
			),
			`
<figure>
	<blockquote class="entry-quote" lang="en" cite="urn:ISBN:978-4-06-519981-7"><p>quote</p></blockquote>
	<figcaption class="c-caption -meta">
		<span class="c-caption__text"><a href="http://example.com" rel="external">引用元</a><small class="c-domain">(<code>example.com</code>)</small></span>
	</figcaption>
</figure>
`.trim(),
		);
	});
});

await test('code', async (t) => {
	await t.test('single line', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
\`\`\`
code1
\`\`\`
`,
				),
			),
			`
<div class="entry-code">
	<pre class="entry-code__code"><code id="code-608b37cf873ae12ce9d2169eeb9f1359">code1</code></pre>
</div>
`.trim(),
		);
	});

	await t.test('multi line', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
\`\`\`
code1
code*2*
\`\`\`
`,
				),
			),
			`
<div class="entry-code">
	<div class="entry-code__clipboard">
		<button type="button" class="entry-code__clipboard-button js-button-clipboard" data-target="code-3247df396b0e96d79af9ae67b7500fea" data-feedbacked-by="fb-3247df396b0e96d79af9ae67b7500fea" data-feedback-text="コピーしました" data-feedback-duration="3s"><img src="/image/copy.svg" alt="コピー" width="16" height="16" /></button><output class="entry-code__clipboard-feedback" id="fb-3247df396b0e96d79af9ae67b7500fea"></output>
	</div>
	<pre class="entry-code__code"><code id="code-3247df396b0e96d79af9ae67b7500fea">code1
code*2*</code></pre>
</div>
`.trim(),
		);
	});

	await t.test('lang', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
\`\`\`html
<p>code1</p>
<p>code*2*</p>
\`\`\`
`,
				),
			),
			`
<div class="entry-code">
	<div class="entry-code__clipboard">
		<button type="button" class="entry-code__clipboard-button js-button-clipboard" data-target="code-e29e42be83cd7ab3e69a92ec404915c8" data-feedbacked-by="fb-e29e42be83cd7ab3e69a92ec404915c8" data-feedback-text="コピーしました" data-feedback-duration="3s"><img src="/image/copy.svg" alt="コピー" width="16" height="16" /></button><output class="entry-code__clipboard-feedback" id="fb-e29e42be83cd7ab3e69a92ec404915c8"></output>
	</div>
	<pre class="entry-code__code"><code id="code-e29e42be83cd7ab3e69a92ec404915c8" class="hljs lang-html"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>></span>code1<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>></span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>></span>code*2*<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>></span></code></pre>
</div>
`.trim(),
		);
	});
});

await test('table', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
| th | *th* | th | th |
| - | :- | -: | :-: |
| td | *td* | td | td |
| td | td | td | td |
`,
				),
			),
			`
<table class="entry-table">
	<thead>
		<tr>
			<th scope="col">th</th>
			<th scope="col" style="text-align: start"><em>th</em></th>
			<th scope="col" style="text-align: end">th</th>
			<th scope="col" style="text-align: center">th</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>td</td>
			<td style="text-align: start"><em>td</em></td>
			<td style="text-align: end">td</td>
			<td style="text-align: center">td</td>
		</tr>
		<tr>
			<td>td</td>
			<td style="text-align: start">td</td>
			<td style="text-align: end">td</td>
			<td style="text-align: center">td</td>
		</tr>
	</tbody>
</table>
`.trim(),
		);
	});

	await t.test('first row header', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
| ~th | th |
| - | - |
| th | td |
| th | td |
`,
				),
			),
			`
<table class="entry-table">
	<thead>
		<tr>
			<th scope="col">th</th>
			<th scope="col">th</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<th scope="row">th</th>
			<td>td</td>
		</tr>
		<tr>
			<th scope="row">th</th>
			<td>td</td>
		</tr>
	</tbody>
</table>
`.trim(),
		);
	});

	await t.test('thead th empty', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
| th | |
| - | - |
| td | td |
| td | td |
`,
				),
			),
			`
<table class="entry-table">
	<thead>
		<tr>
			<th scope="col">th</th>
			<td></td>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>td</td>
			<td>td</td>
		</tr>
		<tr>
			<td>td</td>
			<td>td</td>
		</tr>
	</tbody>
</table>
`.trim(),
		);
	});

	await t.test('tbody th empty', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
| ~ | th |
| - | - |
| | td |
| th | td |
`,
				),
			),
			`
<table class="entry-table">
	<thead>
		<tr>
			<td></td>
			<th scope="col">th</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td></td>
			<td>td</td>
		</tr>
		<tr>
			<th scope="row">th</th>
			<td>td</td>
		</tr>
	</tbody>
</table>
`.trim(),
		);
	});

	await t.test('no thead', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
| td | td |
| td | td |
`,
				),
			),
			`
<p>| td | td | | td | td |</p>
`.trim(),
		);
	});
});

await test('box', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
text1
:::
`,
				),
			),
			`
<div class="entry-box -normal"><p>text1</p></div>
`.trim(),
		);
	});

	await t.test('multi line', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
text1

text*2*
:::
`,
				),
			),
			`
<div class="entry-box -normal">
	<p>text1</p>
	<p>text<em>2</em></p>
</div>
`.trim(),
		);
	});

	await t.test('last child no text', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
text1

text*2*

:::
`,
				),
			),
			`
<div class="entry-box -normal">
	<p>text1</p>
	<p>text<em>2</em></p>
</div>
`.trim(),
		);
	});

	await t.test('& > :not(p)', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
text1

- list

:::
`,
				),
			),
			`
<div class="entry-box -normal">
	<p>text1</p>
	<ul class="entry-list">
		<li>list</li>
	</ul>
</div>
`.trim(),
		);
	});

	await t.test('Note', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
note: note*1*
:::
`,
				),
			),
			`
<div class="entry-box -normal">
	<p class="entry-note">
		<span class="entry-note__sign">※</span><span class="entry-note__text">note<em>1</em></span>
	</p>
</div>
`.trim(),
		);
	});

	await t.test('no name', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::
text1

text*2*
:::
`,
				),
			),
			`
<p>::: text1</p>
<p>text<em>2</em> :::</p>
`.trim(),
		);
	});

	await t.test('no close', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
:::normal
text1
`,
				),
			),
			`
<p>:::normal text1</p>
`.trim(),
		);
	});
});

await test('Link', async (t) => {
	await t.test('single', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(await markdown.toHtml('[link](http://example.com)')),
			`
<div class="entry-link">
	<p><a href="http://example.com" rel="external">link</a><small class="c-domain">(<code>example.com</code>)</small></p>
</div>
`.trim(),
		);
	});

	await t.test('multi', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(await markdown.toHtml('[link](http://example.com)\n[link](http://example.com)')),
			`
<div class="entry-link">
	<p><a href="http://example.com" rel="external">link</a><small class="c-domain">(<code>example.com</code>)</small></p>
	<p><a href="http://example.com" rel="external">link</a><small class="c-domain">(<code>example.com</code>)</small></p>
</div>
`.trim(),
		);
	});
});

await test('Note', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
note: note*1*
`,
				),
			),
			`
<p class="entry-note">
	<span class="entry-note__sign">※</span><span class="entry-note__text">note<em>1</em></span>
</p>
`.trim(),
		);
	});

	await t.test('in list', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- note: note*1*
`,
				),
			),
			`
<ul class="entry-list">
	<li>note: note<em>1</em></li>
</ul>
`.trim(),
		);
	});
});

await test('Insert', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
+2023-01-01: ins*1*
`,
				),
			),
			`
<p class="entry-insert">
	<span class="entry-insert__date">2023年1月1日追記</span><ins datetime="2023-01-01" class="entry-insert__text">ins<em>1</em></ins>
</p>
`.trim(),
		);
	});

	await t.test('in list', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- +2023-01-01: ins*1*
`,
				),
			),
			`
<ul class="entry-list">
	<li>+2023-01-01: ins<em>1</em></li>
</ul>
`.trim(),
		);
	});
});

await test('Image', async (t) => {
	await t.test('JPEG', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg: title
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/thumb/file.jpg@d=640x480;q=60.avif" srcset="/entry/image/thumb/file.jpg@d=1280x960;q=30.avif 2x" alt="画像" class="entry-embed__image" /></div>
	<figcaption class="c-caption">
		<span class="c-caption__text">title</span><a href="/entry/image/file.jpg" class="c-caption__media-expansion"><img src="/image/media-expansion.svg" alt="" width="16" height="16" />画像のみで表示</a>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('SVG', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.svg: title
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/file.svg" alt="画像" class="entry-embed__image" /></div>
	<figcaption class="c-caption"><span class="c-caption__text">title</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('MP4', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.mp4: title
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><video src="/entry/video/file.mp4" controls class="entry-embed__video"></video></div>
	<figcaption class="c-caption"><span class="c-caption__text">title</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('invalid extension', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.xxx: title
`,
				),
			),
			`
<figure>
	<div class="entry-embed"></div>
	<figcaption class="c-caption"><span class="c-caption__text">title</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - img size', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg: title <1920x1280>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/thumb/file.jpg@d=640x480;q=60.avif" srcset="/entry/image/thumb/file.jpg@d=1280x960;q=30.avif 2x" alt="画像" width="640" height="427" class="entry-embed__image" /></div>
	<figcaption class="c-caption">
		<span class="c-caption__text">title</span><a href="/entry/image/file.jpg" class="c-caption__media-expansion"><img src="/image/media-expansion.svg" alt="" width="16" height="16" />画像のみで表示</a>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - SVG size', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.svg: title <1920x1280>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/file.svg" alt="画像" width="1920" height="1280" class="entry-embed__image" /></div>
	<figcaption class="c-caption"><span class="c-caption__text">title</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - video size', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.mp4: title <1920x1280>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><video src="/entry/video/file.mp4" controls width="1920" height="1280" class="entry-embed__video"></video></div>
	<figcaption class="c-caption"><span class="c-caption__text">title</span></figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - last non Text', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg: title \`code\`
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/thumb/file.jpg@d=640x480;q=60.avif" srcset="/entry/image/thumb/file.jpg@d=1280x960;q=30.avif 2x" alt="画像" class="entry-embed__image" /></div>
	<figcaption class="c-caption">
		<span class="c-caption__text">title <code>code</code></span
		><a href="/entry/image/file.jpg" class="c-caption__media-expansion"><img src="/image/media-expansion.svg" alt="" width="16" height="16" />画像のみで表示</a>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - HTML', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg: title <meta>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/thumb/file.jpg@d=640x480;q=60.avif" srcset="/entry/image/thumb/file.jpg@d=1280x960;q=30.avif 2x" alt="画像" class="entry-embed__image" /></div>
	<figcaption class="c-caption">
		<span class="c-caption__text">title</span><a href="/entry/image/file.jpg" class="c-caption__media-expansion"><img src="/image/media-expansion.svg" alt="" width="16" height="16" />画像のみで表示</a>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('meta - Text', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg: title <10 10>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><img src="/entry/image/thumb/file.jpg@d=640x480;q=60.avif" srcset="/entry/image/thumb/file.jpg@d=1280x960;q=30.avif 2x" alt="画像" class="entry-embed__image" /></div>
	<figcaption class="c-caption">
		<span class="c-caption__text">title</span><a href="/entry/image/file.jpg" class="c-caption__media-expansion"><img src="/image/media-expansion.svg" alt="" width="16" height="16" />画像のみで表示</a>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('no separator', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@file.jpg title
`,
				),
			),
			`
<p>@file.jpg title</p>
`.trim(),
		);
	});

	await t.test('in list', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- @file.jpg: title
`,
				),
			),
			`
<ul class="entry-list">
	<li>@file.jpg: title</li>
</ul>
`.trim(),
		);
	});
});

await test('YouTube', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: 1234567890 title
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><iframe src="https://www.youtube-nocookie.com/embed/1234567890?cc_load_policy=1" allow="encrypted-media; fullscreen; gyroscope; picture-in-picture" title="YouTube 動画" width="640" height="360" class="entry-embed__frame" style="--aspect-ratio: 640/360"></iframe></div>
	<figcaption class="c-caption">
		<span class="c-caption__text"
			><a href="https://www.youtube.com/watch?v=1234567890" rel="external">title</a><small class="c-domain"><img src="/image/icon/youtube.svg" alt="(YouTube)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('size', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: 1234567890 title <100x150>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><iframe src="https://www.youtube-nocookie.com/embed/1234567890?cc_load_policy=1" allow="encrypted-media; fullscreen; gyroscope; picture-in-picture" title="YouTube 動画" width="100" height="150" class="entry-embed__frame" style="--aspect-ratio: 100/150"></iframe></div>
	<figcaption class="c-caption">
		<span class="c-caption__text"
			><a href="https://www.youtube.com/watch?v=1234567890" rel="external">title</a><small class="c-domain"><img src="/image/icon/youtube.svg" alt="(YouTube)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('start', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: 1234567890 title <10s>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><iframe src="https://www.youtube-nocookie.com/embed/1234567890?cc_load_policy=1&amp;start=10" allow="encrypted-media; fullscreen; gyroscope; picture-in-picture" title="YouTube 動画" width="640" height="360" class="entry-embed__frame" style="--aspect-ratio: 640/360"></iframe></div>
	<figcaption class="c-caption">
		<span class="c-caption__text"
			><a href="https://www.youtube.com/watch?v=1234567890&amp;t=10s" rel="external">title</a><small class="c-domain"><img src="/image/icon/youtube.svg" alt="(YouTube)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('start & end', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: 1234567890 title <10-20s>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><iframe src="https://www.youtube-nocookie.com/embed/1234567890?cc_load_policy=1&amp;start=10&amp;end=20" allow="encrypted-media; fullscreen; gyroscope; picture-in-picture" title="YouTube 動画" width="640" height="360" class="entry-embed__frame" style="--aspect-ratio: 640/360"></iframe></div>
	<figcaption class="c-caption">
		<span class="c-caption__text"
			><a href="https://www.youtube.com/watch?v=1234567890&amp;t=10s" rel="external">title</a><small class="c-domain"><img src="/image/icon/youtube.svg" alt="(YouTube)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('size & start & end', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: 1234567890 title <100x150 10-20s>
`,
				),
			),
			`
<figure>
	<div class="entry-embed"><iframe src="https://www.youtube-nocookie.com/embed/1234567890?cc_load_policy=1&amp;start=10&amp;end=20" allow="encrypted-media; fullscreen; gyroscope; picture-in-picture" title="YouTube 動画" width="100" height="150" class="entry-embed__frame" style="--aspect-ratio: 100/150"></iframe></div>
	<figcaption class="c-caption">
		<span class="c-caption__text"
			><a href="https://www.youtube.com/watch?v=1234567890&amp;t=10s" rel="external">title</a><small class="c-domain"><img src="/image/icon/youtube.svg" alt="(YouTube)" width="16" height="16" /></small
		></span>
	</figcaption>
</figure>
`.trim(),
		);
	});

	await t.test('id invalid', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@youtube: aaa@
`,
				),
			),
			`
<p>@youtube: aaa@</p>
`.trim(),
		);
	});

	await t.test('in list', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- @youtube: 1234567890 title
`,
				),
			),
			`
<ul class="entry-list">
	<li>@youtube: 1234567890 title</li>
</ul>
`.trim(),
		);
	});
});

await test('Amazon', async (t) => {
	await t.test('normal', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@amazon: 1234567890 title
`,
				),
			),
			`
<div class="entry-amazon">
	<div class="entry-amazon__label">Amazonで買う</div>
	<p class="entry-amazon__item">
		<a href="https://www.amazon.co.jp/dp/1234567890/ref=nosim?tag=w0s.jp-22" rel="external"
			><span class="entry-amazon__title"><span class="entry-amazon__link">title</span></span
			><span class="entry-amazon__thumb"><img src="/image/amazon-noimage.svg" alt="" width="113" height="160" /></span
		></a>
	</p>
</div>
`.trim(),
		);
	});

	await t.test('image', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@amazon: 1234567890 title <abcdef>
`,
				),
			),
			`
<div class="entry-amazon">
	<div class="entry-amazon__label">Amazonで買う</div>
	<p class="entry-amazon__item">
		<a href="https://www.amazon.co.jp/dp/1234567890/ref=nosim?tag=w0s.jp-22" rel="external"
			><span class="entry-amazon__title"><span class="entry-amazon__link">title</span></span
			><span class="entry-amazon__thumb"><img src="https://m.media-amazon.com/images/I/abcdef._SL160_.jpg" srcset="https://m.media-amazon.com/images/I/abcdef._SL320_.jpg 2x" alt="" /></span
		></a>
	</p>
</div>
`.trim(),
		);
	});

	await t.test('image size (width > height)', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@amazon: 1234567890 title <abcdef 150x99>
`,
				),
			),
			`
<div class="entry-amazon">
	<div class="entry-amazon__label">Amazonで買う</div>
	<p class="entry-amazon__item">
		<a href="https://www.amazon.co.jp/dp/1234567890/ref=nosim?tag=w0s.jp-22" rel="external"
			><span class="entry-amazon__title"><span class="entry-amazon__link">title</span></span
			><span class="entry-amazon__thumb"><img src="https://m.media-amazon.com/images/I/abcdef._SL160_.jpg" srcset="https://m.media-amazon.com/images/I/abcdef._SL320_.jpg 2x" alt="" width="160" height="106" /></span
		></a>
	</p>
</div>
`.trim(),
		);
	});

	await t.test('image size (width < height)', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@amazon: 1234567890 title <abcdef 99x150>
`,
				),
			),
			`
<div class="entry-amazon">
	<div class="entry-amazon__label">Amazonで買う</div>
	<p class="entry-amazon__item">
		<a href="https://www.amazon.co.jp/dp/1234567890/ref=nosim?tag=w0s.jp-22" rel="external"
			><span class="entry-amazon__title"><span class="entry-amazon__link">title</span></span
			><span class="entry-amazon__thumb"><img src="https://m.media-amazon.com/images/I/abcdef._SL160_.jpg" srcset="https://m.media-amazon.com/images/I/abcdef._SL320_.jpg 2x" alt="" width="106" height="160" /></span
		></a>
	</p>
</div>
`.trim(),
		);
	});

	await t.test('asin invalid', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
@amazon: 1234 title
`,
				),
			),
			`
<p>@amazon: 1234 title</p>
`.trim(),
		);
	});

	await t.test('in list', async () => {
		const markdown = new Markdown();
		assert.equal(
			await format(
				await markdown.toHtml(
					`
- @amazon: 1234567890 title
`,
				),
			),
			`
<ul class="entry-list">
	<li>@amazon: 1234567890 title</li>
</ul>
`.trim(),
		);
	});
});
