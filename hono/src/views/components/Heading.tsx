import type { FC, PropsWithChildren } from 'hono/jsx';

const Title: FC<PropsWithChildren<{ headingLevel: 2 | 3 | 4 | 5 | 6 }>> = async ({ children, headingLevel }) => {
	const Heading = `h${headingLevel}` as const;

	return (
		<div class="p-hdg">
			<Heading>{children}</Heading>
		</div>
	);
};

export default Title;
