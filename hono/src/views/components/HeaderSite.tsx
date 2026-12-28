import type { FC } from 'hono/jsx';

const HeaderSite: FC<{ pagePath: string; heading?: boolean; siteName: string; summary: string }> = async ({ pagePath, heading = false, siteName, summary }) => (
	<>
		{heading ? (
			<hgroup class="p-site">
				<h1 class="p-site__name">
					<a href={pagePath !== '/' ? '/' : undefined}>{siteName}</a>
				</h1>
				<p class="p-site__summary">{summary}</p>
			</hgroup>
		) : (
			<div class="p-site">
				<div class="p-site__name">
					<a href="/">{siteName}</a>
				</div>
				<p class="p-site__summary">{summary}</p>
			</div>
		)}
	</>
);

export default HeaderSite;
