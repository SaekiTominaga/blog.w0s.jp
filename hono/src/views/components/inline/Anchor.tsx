import type { FC, PropsWithChildren } from 'hono/jsx';

const getHref = (href: string | undefined): string | undefined => {
	if (href === undefined) {
		return undefined;
	}

	if (/^https:\/\/www\.amazon\.[a-z]+(\.[a-z]+)?\/dp\/([A-Z0-9]{10})\/$/v.test(href)) {
		return `${href}ref=nosim?tag=w0s.jp-22`;
	}

	return href;
};

const isExternal = (href: string | undefined): boolean => {
	if (href === undefined || !URL.canParse(href)) {
		return false;
	}

	return !['w0s.jp'].includes(new URL(href).host);
};

const Anchor: FC<PropsWithChildren<{ href: string; id?: string; 'aria-labelledby'?: string[] }>> = async ({
	children,
	href,
	id,
	'aria-labelledby': ariaLabelledby,
}) => (
	<a href={getHref(href)} rel={isExternal(href) ? 'external' : undefined} id={id} aria-labelledby={ariaLabelledby?.join(' ')}>
		{children}
	</a>
);

export default Anchor;
