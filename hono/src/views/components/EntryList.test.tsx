import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import dayjs from 'dayjs';
import { render } from '../../util/jsx.ts';
import EntryList from './EntryList.tsx';

await test('require attributes', async () => {
	assert.equal(
		await render(
			<EntryList
				type="list"
				entries={[
					{
						id: 1,
						title: 'string',
						image: undefined,
						registedAt: dayjs('2000-01-02'),
						updatedAt: undefined,
					},
				]}
			/>,
		),
		'<ul class="p-entry-list -list"><li><div class="p-entry-list__item"><a href="/entry/1"><span class="p-entry-list__title"><span class="p-entry-list__link">string</span></span><span class="p-entry-list__thumb"><img src="/image/noimage.svg" alt="" width="180" height="120"/></span></a><div class="p-entry-list__meta"><div class="c-entry-meta"><p><span class="c-entry-meta__name">投稿</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></p></div></div></div></li></ul>',
	);
});

await test('image', async (t) => {
	await t.test('1x only', async () => {
		assert.equal(
			await render(
				<EntryList
					type="list"
					entries={[
						{
							id: 1,
							title: 'string',
							image: {
								src1x: 'image.png',
								width: 100,
								height: 120,
							},
							registedAt: dayjs('2000-01-02'),
							updatedAt: undefined,
						},
					]}
				/>,
			),
			'<ul class="p-entry-list -list"><li><div class="p-entry-list__item"><a href="/entry/1"><span class="p-entry-list__title"><span class="p-entry-list__link">string</span></span><span class="p-entry-list__thumb"><img src="image.png" alt="" width="100" height="120"/></span></a><div class="p-entry-list__meta"><div class="c-entry-meta"><p><span class="c-entry-meta__name">投稿</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></p></div></div></div></li></ul>',
		);
	});

	await t.test('2x', async () => {
		assert.equal(
			await render(
				<EntryList
					type="list"
					entries={[
						{
							id: 1,
							title: 'string',
							image: {
								src1x: 'image.png',
								src2x: 'image@2x.png',
								width: 100,
								height: 120,
							},
							registedAt: dayjs('2000-01-02'),
							updatedAt: undefined,
						},
					]}
				/>,
			),
			'<ul class="p-entry-list -list"><li><div class="p-entry-list__item"><a href="/entry/1"><span class="p-entry-list__title"><span class="p-entry-list__link">string</span></span><span class="p-entry-list__thumb"><img src="image.png" srcset="image@2x.png 2x" alt="" width="100" height="120"/></span></a><div class="p-entry-list__meta"><div class="c-entry-meta"><p><span class="c-entry-meta__name">投稿</span><span class="c-entry-meta__separator">:</span><time class="c-entry-meta__value" datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></p></div></div></div></li></ul>',
		);
	});
});
