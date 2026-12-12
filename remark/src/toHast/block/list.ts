import type { ElementContent } from 'hast';
import type { List, Parent } from 'mdast';
import type { State } from 'mdast-util-to-hast';

/**
 * <ol>, <ul>
 */

export const listToHast = (state: State, node: List, parent: Parent | undefined): ElementContent | ElementContent[] | undefined => {
	const listItems = node.children;

	if (node.ordered) {
		/* Ordered list */
		return {
			type: 'element',
			tagName: 'ol',
			properties: {
				className: ['entry-list-ordered'],
				'data-digit': listItems.length.toString().length,
				start: node.start !== null && node.start !== 1 ? node.start : undefined,
			},
			children: state.all(node),
		};
	}

	/* Unordered list */
	return {
		type: 'element',
		tagName: 'ul',
		properties: {
			className: parent?.type !== 'listItem' ? ['entry-list'] : undefined,
		},
		children: state.all(node),
	};
};
