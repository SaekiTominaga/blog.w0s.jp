import type { FC } from 'hono/jsx';
import FooterAds from '../../components/FooterAds.tsx';
import FooterNav from '../../components/FooterNav.tsx';
import FooterSocial from '../../components/FooterSocial.tsx';

const PageFooter: FC = async () => (
	<footer id="footer" class="l-footer">
		<div class="l-footer__nav">
			<FooterNav
				datas={[
					{ name: '制作者', url: new URL('https://w0s.jp/info') },
					{ name: 'プライバシーポリシー', url: new URL('https://w0s.jp/privacy'), linkRel: ['privacy-policy'] },
					{ name: '当サイトの Web 技術', url: new URL('https://w0s.jp/technology') },
					{ name: '問い合わせ', url: new URL('https://w0s.jp/contact') },
				]}
			/>
		</div>

		<div class="l-footer__social">
			<FooterSocial
				datas={[
					{
						name: 'GitHub',
						url: new URL('https://github.com/SaekiTominaga/blog.w0s.jp'),
						iconFilename: 'github.svg',
					},
					{
						name: 'Mastodon',
						url: new URL('https://fedibird.com/@SaekiTominaga'),
						iconFilename: 'mastodon.svg',
					},
					{
						name: 'Bluesky',
						url: new URL('https://bsky.app/profile/w0s.jp'),
						iconFilename: 'bluesky.svg',
					},
					{
						name: 'YouTube',
						url: new URL('https://www.youtube.com/@SaekiTominaga'),
						iconFilename: 'youtube.svg',
					},
				]}
			/>
		</div>

		<div class="l-footer__ads">
			<FooterAds heading="広告" googleFormat="autorelaxed" googleClient="ca-pub-3297715785193216" googleSlot="5374501322" />
		</div>
	</footer>
);

export default PageFooter;
