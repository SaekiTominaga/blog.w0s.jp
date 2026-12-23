import type { FC } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';

const ListBlockArrow: FC<{ href?: string | undefined; text: string | JSX.Element }> = async ({ href, text }) => (
	<a href={href} aria-current={href === undefined ? 'page' : undefined} class="c-link-block-arrow">
		<span class="c-link-block-arrow__text">{text}</span>
	</a>
);

export default ListBlockArrow;
