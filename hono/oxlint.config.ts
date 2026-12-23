import config from '@w0s/oxlint-config/node';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [config],
	overrides: [
		{
			files: ['*.tsx'],
			rules: {
				'eslint/no-template-curly-in-string': 'off',
				'typescript/prefer-readonly-parameter-types': 'off',
			},
		},
		{
			files: ['src/**/*.ts'],
			rules: {
				'node/no-process-env': 'off',
			},
		},
		{
			files: ['src/db/**/*.ts'],
			rules: {
				'typescript/no-non-null-assertion': 'off',
				'unicorn/no-null': 'off',
			},
		},
		{
			files: ['src/app.ts'],
			rules: {
				'node/callback-return': 'off',
				'promise/prefer-await-to-callbacks': 'off',
			},
		},
		{
			files: ['src/logger.ts'],
			rules: {
				'typescript/no-unsafe-class-instance-assignment': 'off',
			},
		},
	],
});
