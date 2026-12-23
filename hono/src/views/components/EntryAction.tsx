import type { FC } from 'hono/jsx';
import LinkButton from './inline/LinkButton.tsx';

const EntryAction: FC = async () => (
	<section class="p-entry-action">
		<p>
			<LinkButton type="feed" linkHref="/feed" linkType="application/atom+xml" iconFilename="feed.svg">
				新着フィード
			</LinkButton>
		</p>
		<p>
			<LinkButton type="github" linkHref="https://github.com/SaekiTominaga/blog.w0s.jp/issues/new/choose" linkRel={['external']} iconFilename="github.svg">
				コメント <small>(Issue)</small>
			</LinkButton>
		</p>
	</section>
);

export default EntryAction;
