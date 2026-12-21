import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FooterSocial from './FooterSocial.tsx';

await test('multi data', async () => {
	assert.equal(
		await render(
			<FooterSocial
				datas={[
					{ name: 'name1', url: new URL('http://example.com/social1'), iconFilename: 'sns1.png' },
					{ name: 'name2', url: new URL('http://example.com/social2'), iconFilename: 'sns2.png' },
				]}
			/>,
		),
		'<ul class="p-footer-social"><li><a href="http://example.com/social1" rel="external"><span class="p-footer-social__icon"><img src="/image/icon/sns1.png" alt="" width="48" height="48"/></span><span class="p-footer-social__title">name1</span></a></li><li><a href="http://example.com/social2" rel="external"><span class="p-footer-social__icon"><img src="/image/icon/sns2.png" alt="" width="48" height="48"/></span><span class="p-footer-social__title">name2</span></a></li></ul>',
	);
});
