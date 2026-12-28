import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FooterAds from './FooterAds.tsx';

await test('no attribute', async () => {
	assert.equal(
		await render(<FooterAds heading="heading" googleFormat="format" googleClient="client" googleSlot="slot" />),
		'<section class="p-ads"><h2 class="p-ads__hdg">heading</h2><ins class="adsbygoogle js-ads-google" data-ad-format="format" data-ad-client="client" data-ad-slot="slot"></ins></section>',
	);
});
