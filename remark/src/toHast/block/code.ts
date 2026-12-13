import crypto from 'node:crypto';
import type { ElementContent, Properties } from 'hast';
import type { Code } from 'mdast';
import type { State } from 'mdast-util-to-hast';
import config from '../../config.ts';

/**
 * <pre><code>
 */

export const codeToHast = (_state: State, node: Code): ElementContent | ElementContent[] | undefined => {
	const { value, position, lang } = node;

	let positionString = ''; // コードの位置情報（position プロパティ）を文字列化する
	if (position !== undefined) {
		const { start, end } = position;

		positionString = `${String(start.line)}${String(start.column)}${String(start.offset)}${String(end.line)}${String(end.column)}${String(end.offset)}`;
	}

	const hash = crypto.createHash('md5');
	hash.update(`${positionString}${value}`);
	const id = hash.digest('hex'); // ID のベースとなる文字列（記事内でのユニークさを保つためにコード文字列と位置情報を組み合わせた文字列を元にする）
	const codeId = `code-${id}`; // コード ID
	const feedbackId = `fb-${id}`; // フィードバック ID

	const codeProperties: Properties = {
		id: codeId,
	};
	if (lang !== null && lang !== undefined && config.codeLanguages.includes(lang)) {
		codeProperties.className = [`lang-${lang}`];
	}

	const codeChildren: ElementContent[] = [];
	if (value.includes('\n')) {
		/* 複数行の場合はクリップボードボタンを表示 */
		codeChildren.push({
			type: 'element',
			tagName: 'div',
			properties: {
				className: ['entry-code__clipboard'],
			},
			children: [
				{
					type: 'element',
					tagName: 'button',
					properties: {
						type: 'button',
						className: ['entry-code__clipboard-button', 'js-button-clipboard'],
						'data-target': codeId,
						'data-feedbacked-by': feedbackId,
						'data-feedback-text': 'コピーしました',
						'data-feedback-duration': '3s',
					},
					children: [
						{
							type: 'element',
							tagName: 'img',
							properties: {
								src: '/image/copy.svg',
								alt: 'コピー',
								width: '16',
								height: '16',
							},
							children: [],
						},
					],
				},
				{
					type: 'element',
					tagName: 'output',
					properties: {
						className: ['entry-code__clipboard-feedback'],
						id: feedbackId,
					},
					children: [],
				},
			],
		});
	}
	codeChildren.push({
		type: 'element',
		tagName: 'pre',
		properties: {
			className: ['entry-code__code'],
		},
		children: [
			{
				type: 'element',
				tagName: 'code',
				properties: codeProperties,
				children: [
					{
						type: 'text',
						value: value,
					},
				],
			},
		],
	});

	return {
		type: 'element',
		tagName: 'div',
		properties: {
			className: ['entry-code'],
		},
		children: codeChildren,
	};
};
