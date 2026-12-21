import type { FC } from 'hono/jsx';

const FooterNav: FC<{
	datas: {
		name: string;
		url: URL;
		linkRel?: string[];
	}[];
}> = async ({ datas }) => (
	<ul class="p-footer-nav">
		{datas.map(async (data) => (
			<li>
				<a href={data.url.toString()} rel={data.linkRel?.join(' ')}>
					{data.name}
				</a>
			</li>
		))}
	</ul>
);

export default FooterNav;
