import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import dayjs from 'dayjs';
import { render } from '../../util/jsx.ts';
import EntryRelation from './EntryRelation.tsx';

await test('require attributes', async () => {
	assert.equal(
		await render(
			<EntryRelation
				heading="heading"
				relations={[
					{
						id: 1,
						title: 'entry<b>1</b>',
						image: undefined,
						registedAt: dayjs('2000-01-01'),
					},
					{
						id: 2,
						title: 'entry<b>2</b>',
						image: {
							src1x: 'image.png',
							width: 100,
							height: 120,
						},
						registedAt: dayjs('2000-01-02'),
					},
				]}
			/>,
		),
		'<section class="p-entry-relation"><h2 class="p-entry-relation__hdg">heading</h2><ul class="p-entry-relation__list"><li><div class="p-entry-relation-item"><a href="1"><span class="p-entry-relation-item__thumb"><img src="/image/noimage.svg" alt="" width="180" height="120"/></span><span class="p-entry-relation-item__title">entry<b>1</b></span></a><div class="p-entry-relation-item__meta"><time datetime="2000-01-01T00:00:00+09:00">2000年1月1日</time></div></div></li><li><div class="p-entry-relation-item"><a href="2"><span class="p-entry-relation-item__thumb"><img src="image.png" alt="" width="100" height="120"/></span><span class="p-entry-relation-item__title">entry<b>2</b></span></a><div class="p-entry-relation-item__meta"><time datetime="2000-01-02T00:00:00+09:00">2000年1月2日</time></div></div></li></ul></section>',
	);
});
