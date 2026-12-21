import type { FC, PropsWithChildren } from 'hono/jsx';

const LinkButton: FC<
	PropsWithChildren<{
		type?: 'feed' | 'github';
		linkHref: string;
		linkRel?: string[];
		linkType?: string;
		iconFilename: string;
	}>
> = async ({ children, type, linkHref, linkRel, linkType, iconFilename }) => (
	<a href={linkHref} rel={linkRel?.join(' ')} type={linkType} class={['c-button', type !== undefined ? `-${type}` : undefined].join(' ')}>
		<img src={`/image/icon/${iconFilename}`} alt="" width="16" height="16" class="c-button__icon" />
		<span class="c-button__text">{children}</span>
	</a>
);

export default LinkButton;
