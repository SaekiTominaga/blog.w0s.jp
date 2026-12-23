import type { FC, PropsWithChildren } from 'hono/jsx';

const Title: FC<PropsWithChildren> = async ({ children }) => (
	<div class="p-title">
		<h1>{children}</h1>
	</div>
);

export default Title;
