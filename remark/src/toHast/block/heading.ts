import type { ElementContent } from 'hast';
import type { Heading } from 'mdast';
import type { State } from 'mdast-util-to-hast';

/**
 * <hn>
 */

interface XHeading extends Heading {
	id?: string;
}

export const xHeadingToHast = (state: State, node: XHeading): ElementContent | ElementContent[] | undefined => {
	const { depth, id } = node;

	if (id === undefined) {
		return {
			type: 'element',
			tagName: 'hr',
			properties: {
				className: ['entry-separator'],
			},
			children: [],
		};
	}

	return {
		type: 'element',
		tagName: 'div',
		properties: {
			className: ['entry-hdg'],
		},
		children: [
			{
				type: 'element',
				tagName: `h${String(depth)}`,
				properties: {},
				children: state.all(node),
			},
			{
				type: 'element',
				tagName: 'p',
				properties: {
					className: ['entry-hdg__self'],
				},
				children: [
					{
						type: 'element',
						tagName: 'a',
						properties: {
							href: `#${encodeURIComponent(id)}`,
							className: ['c-self-link'],
						},
						children: [
							{
								type: 'text',
								value: '§',
							},
						],
					},
				],
			},
		],
	};
};
