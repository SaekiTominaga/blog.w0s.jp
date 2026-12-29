/** @type {import('@markuplint/ml-config').Config} */
export default {
	extends: ['@w0s/markuplint-config'],
	parser: {
		'\\.tsx$': '@markuplint/jsx-parser',
	},
	spec: {
		'\\.tsx$': '@markuplint/react-spec',
	},
	rules: {
		'no-restricted-element': ['noscript', 'embed', 'base', 'style', 'h5', 'h6', 's', 'i', 'u', 'wbr', 'area'],
		'class-naming': [
			'/^(l|c|p|u|entry)-([a-z][a-z0-9]*)(-[a-z0-9]+)*(?:__[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*)?(?:--[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*){0,2}$/',
			'/^-([a-z][a-z0-9]*)(-[a-z0-9]+)*$/',
			'/^js-([a-z][a-z0-9]*)(-[a-z0-9]+)*$/',
			'/^adsbygoogle$/',
		],
	},
	nodeRules: [
		{
			selector: 'img',
			rules: {
				'require-attr': ['width', 'height'],
			},
		},
		{
			selector: 'table',
			rules: {
				'require-accessible-name': false,
			},
		},
		{
			selector: 'button > svg[role="img"]',
			rules: {
				'no-aria-on-presentational-children': false,
			},
		},
		{
			selector: '.l-entry__body',
			rules: {
				'no-empty-palpable-content': false,
			},
		},
		{
			/* Customizable Select */
			selector: '.c-search__engine',
			rules: {
				'permitted-contents': false,
			},
		},
		{
			selector: '.adsbygoogle',
			rules: {
				'no-empty-palpable-content': false,
			},
		},
	],
	childNodeRules: [
		{
			selector: '.entry-code__code',
			inheritance: true,
			rules: {
				'class-naming': false,
			},
		},
		{
			/* Customizable Select */
			selector: '.c-search__engine',
			inheritance: true,
			rules: {
				'no-unescaped-char': false,
			},
		},
		{
			selector: 'ImagePreview',
			rules: {
				'no-empty-palpable-content': false,
			},
		},
	],
	pretenders: [
		{
			selector: 'Table',
			as: 'table',
		},
		{
			selector: 'FormCheckbox',
			as: 'input',
		},
		{
			selector: 'FormFile',
			as: 'input',
		},
		{
			selector: 'FormText:not([label])',
			as: 'input',
		},
		{
			selector: 'FormTextarea',
			as: 'textarea',
		},
	],
	overrideMode: 'merge',
	overrides: {
		'**/*.tsx': {
			nodeRules: [
				{
					selector: 'title',
					rules: {
						'permitted-contents': false, // 変数を使用すると「必要以上のコンテンツがあります。必要な要素数の最大は1です」のエラーになる
					},
				},
				{
					selector: 'FormCheckbox,FormFile, FormText:not([label]), FormTextarea',
					rules: {
						'require-accessible-name': false, // pretenders を設定していてもエラーになる
					},
				},
			],
		},
		'./hono/src/views/components/**/*.tsx': {
			rules: {
				'no-empty-palpable-content': false,
			},
		},
		'./hono/src/views/layouts/**/*.tsx': {
			rules: {
				'no-empty-palpable-content': false,
			},
		},
	},
};
