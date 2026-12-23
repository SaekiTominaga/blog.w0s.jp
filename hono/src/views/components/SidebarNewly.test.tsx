import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import SidebarNewly from './SidebarNewly.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(
			<SidebarNewly
				id="id"
				heading="heading"
				nowEntryId={1}
				entries={[
					{
						id: 1,
						title: 'entry<b>1</b>',
					},
					{
						id: 2,
						title: 'entry<b>2</b>',
					},
				]}
			/>,
		),
		'<aside class="p-sidebar-newly" aria-labelledby="id"><h2 class="p-sidebar-newly__hdg" id="id">heading</h2><ul class="p-sidebar-newly__links"><li><a aria-current="page" class="c-link-block-arrow"><span class="c-link-block-arrow__text">entry<b>1</b></span></a></li><li><a href="/entry/2" class="c-link-block-arrow"><span class="c-link-block-arrow__text">entry<b>2</b></span></a></li></ul></aside>',
	);
});
