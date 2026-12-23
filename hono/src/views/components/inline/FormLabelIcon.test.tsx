import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormLabelIcon from './FormLabelIcon.tsx';

await test('optional', async () => {
	assert.equal(await render(<FormLabelIcon required={false} />), '<strong class="c-label-icon -optional">任意</strong>');
});

await test('required', async () => {
	assert.equal(await render(<FormLabelIcon required={true} />), '<strong class="c-label-icon -required">必須</strong>');
});

await test('no icon', async () => {
	assert.equal(await render(<FormLabelIcon required={undefined} />), '');
});
