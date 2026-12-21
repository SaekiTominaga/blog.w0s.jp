import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FooterAds from './FooterAds.tsx';

await test('no attribute', async () => {
	assert.equal(
		await render(<FooterAds heading="heading" />),
		'<section class="p-footer-ads"><h2 class="p-footer-ads__hdg">heading</h2><ins class="adsbygoogle js-ads-google" data-ad-format="autorelaxed" data-ad-client="ca-pub-3297715785193216" data-ad-slot="5374501322"></ins></section>',
	);
});
