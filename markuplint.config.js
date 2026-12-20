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
			selector: '[id], ins.adsbygoogle',
			rules: {
				'no-empty-palpable-content': false,
			},
		},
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
			selector: '.p-post-preview__messages',
			rules: {
				'require-owned-elements': false,
			},
		},
		{
			selector: '.entry-list-description',
			rules: {
				'require-element': false,
			},
		},
		{
			selector: '.entry-table',
			rules: {
				'require-element': ['thead'],
			},
		},
	],
	childNodeRules: [
		{
			selector: '.entry-code__code',
			inheritance: true,
			rules: {
				'class-naming': false,
				'no-empty-palpable-content': false,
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
	],
	overrideMode: 'merge',
	overrides: {
		'**/*.tsx': {
			rules: {
				'no-empty-palpable-content': false,
			},
			nodeRules: [
				{
					selector: 'title',
					rules: {
						'permitted-contents': false, // 変数を使用すると「必要以上のコンテンツがあります。必要な要素数の最大は1です」のエラーになる
					},
				},
				{
					selector: 'img',
					rules: {
						'require-accessible-name': false, // `alt` 属性を設定していても「クセシブルな名前が必要です」のエラーになる
					},
				},
			],
		},
		'.html/**/*.html': {
			rules: {
				'permitted-contents': false, // Customizable Select
			},
		},
		'template/4xx.html': {
			rules: {
				'permitted-contents': false, // Customizable Select
			},
		},
		'template/404.html': {
			rules: {
				'permitted-contents': false, // Customizable Select
			},
		},
	},
};
