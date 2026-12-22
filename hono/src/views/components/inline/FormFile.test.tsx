import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormFile from './FormFile.tsx';

await test('required attributes', async () => {
	assert.equal(await render(<FormFile name="name" />), '<span><input class="c-input-file" type="file" name="name"/></span>');
});

await test('accept', async () => {
	assert.equal(await render(<FormFile name="name" accept="image/*" />), '<span><input class="c-input-file" type="file" name="name" accept="image/*"/></span>');
});

await test('multiple', async () => {
	assert.equal(await render(<FormFile name="name" multiple={true} />), '<span><input class="c-input-file" type="file" name="name" multiple=""/></span>');
});

await test('required', async () => {
	assert.equal(await render(<FormFile name="name" required={true} />), '<span><input class="c-input-file" type="file" name="name" required=""/></span>');
});
