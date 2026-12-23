import { defineConfig } from 'oxfmt';

export default defineConfig({
	singleQuote: true,
	ignorePatterns: ['/.github/ISSUE_TEMPLATE/*.md'],
	sortImports: {
		newlinesBetween: false,
	},
	overrides: [
		{
			files: ['*.html'],
			options: {
				printWidth: 320,
			},
		},
		{
			files: ['*.css'],
			options: {
				singleQuote: false,
			},
		},
	],
});
