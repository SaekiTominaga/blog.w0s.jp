import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormResultMark from './FormResultMark.tsx';

await test('type', async (t) => {
	await t.test('success', async () => {
		assert.equal(await render(<FormResultMark type="success" />), '<span class="c-form-result-mark -success ">✅</span>');
	});

	await t.test('info', async () => {
		assert.equal(await render(<FormResultMark type="info" />), '<span class="c-form-result-mark -info ">ℹ️</span>');
	});

	await t.test('warning', async () => {
		assert.equal(await render(<FormResultMark type="warning" />), '<span class="c-form-result-mark -warning ">⚠️</span>');
	});

	await t.test('error', async () => {
		assert.equal(await render(<FormResultMark type="error" />), '<span class="c-form-result-mark -error ">❌</span>');
	});
});

await test('jsClass', async () => {
	assert.equal(await render(<FormResultMark type="success" jsClass="js-foo" />), '<span class="c-form-result-mark -success js-foo">✅</span>');
});
