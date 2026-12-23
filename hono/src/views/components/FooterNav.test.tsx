import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FooterNav from './FooterNav.tsx';

await test('multi data', async () => {
	assert.equal(
		await render(
			<FooterNav
				datas={[
					{ name: 'name1', url: new URL('http://example.com/1') },
					{ name: 'name2', url: new URL('http://example.com/2'), linkRel: ['rel1', 'rel2'] },
				]}
			/>,
		),
		'<ul class="p-footer-nav"><li><a href="http://example.com/1">name1</a></li><li><a href="http://example.com/2" rel="rel1 rel2">name2</a></li></ul>',
	);
});
