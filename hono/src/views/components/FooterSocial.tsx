import type { FC } from 'hono/jsx';

const FooterSocial: FC<{
	datas: {
		name: string;
		url: URL;
		iconFilename: string;
	}[];
}> = async ({ datas }) => (
	<ul class="p-footer-social">
		{datas.map(async (data) => (
			<li>
				<a href={data.url.toString()} rel="external">
					<span class="p-footer-social__icon">
						<img src={`/image/icon/${data.iconFilename}`} alt="" width="48" height="48" />
					</span>
					<span class="p-footer-social__title">{data.name}</span>
				</a>
			</li>
		))}
	</ul>
);

export default FooterSocial;
