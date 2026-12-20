import type { FC, PropsWithChildren } from 'hono/jsx';

const Box: FC<PropsWithChildren<{ elementName: 'aside' | 'section'; id: string; heading: string; headingLevel: 2 | 3 | 4 | 5 | 6 }>> = async ({
	children,
	elementName,
	id,
	heading,
	headingLevel,
}) => {
	const Root = elementName;
	const Heading = `h${headingLevel}` as const;

	return (
		<Root class="c-box" aria-labelledby={id}>
			<Heading level={headingLevel} className="c-box__hdg" id={id}>
				{heading}
			</Heading>

			{children}
		</Root>
	);
};

export default Box;
