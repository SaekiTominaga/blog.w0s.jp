import type { FC } from 'hono/jsx';

const FooterAds: FC<{ heading: string; googleFormat: string; googleClient: string; googleSlot: string }> = async ({
	heading,
	googleFormat,
	googleClient,
	googleSlot,
}) => (
	<section class="p-ads">
		<h2 class="p-ads__hdg">{heading}</h2>

		<ins class="adsbygoogle js-ads-google" data-ad-format={googleFormat} data-ad-client={googleClient} data-ad-slot={googleSlot}></ins>
	</section>
);

export default FooterAds;
