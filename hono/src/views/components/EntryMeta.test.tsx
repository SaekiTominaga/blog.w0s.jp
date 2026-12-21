import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import dayjs from 'dayjs';
import { render } from '../../util/jsx.ts';
import EntryMeta from './EntryMeta.tsx';

await test('require attributes', async () => {
	assert.equal(
		await render(<EntryMeta registedAt={dayjs('2000-01-02')} />),
		'<div class="c-entry-meta"><p><span class="c-entry-meta__name">投稿</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></p></div>',
	);
});

await test('updatedAt', async () => {
	assert.equal(
		await render(<EntryMeta registedAt={dayjs('2000-01-02')} updatedAt={dayjs('2001-02-03')} />),
		'<div class="c-entry-meta"><p><span class="c-entry-meta__name">投稿</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></p><p><span class="c-entry-meta__name">最終更新</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2001-02-03T00:00:00+09:00">2001年2月3日</time></p></div>',
	);
});
