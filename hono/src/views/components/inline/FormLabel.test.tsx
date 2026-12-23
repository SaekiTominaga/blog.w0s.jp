import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormLabel from './FormLabel.tsx';

await test('minimum attributes', async () => {
	assert.equal(await render(<FormLabel label="label" />), '<label class="c-label">label</label>');
});

await test('for', async () => {
	assert.equal(await render(<FormLabel label="label" for="id" />), '<label for="id" class="c-label">label</label>');
});

await test('icon', async () => {
	assert.equal(
		await render(<FormLabel label="label" required={true} />),
		'<label class="c-label">label <strong class="c-label-icon -required">必須</strong></label>',
	);
});
