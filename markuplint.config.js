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
					selector: 'FormCheckbox, FormFile, FormText:not([label]), FormTextarea',
					rules: {
						'require-accessible-name': false, // pretenders を設定していてもエラーになる
					},
				},
			],
		},
	},
};
