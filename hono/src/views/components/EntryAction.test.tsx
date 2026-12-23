import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import EntryAction from './EntryAction.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(<EntryAction />),
		'<section class="p-entry-action"><p><a href="/feed" type="application/atom+xml" class="c-button -feed"><img src="/image/icon/feed.svg" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">新着フィード</span></a></p><p><a href="https://github.com/SaekiTominaga/blog.w0s.jp/issues/new/choose" rel="external" class="c-button -github"><img src="/image/icon/github.svg" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">コメント <small>(Issue)</small></span></a></p></section>',
	);
});
