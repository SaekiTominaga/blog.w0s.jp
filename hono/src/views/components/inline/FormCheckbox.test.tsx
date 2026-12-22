import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormCheckbox from './FormCheckbox.tsx';

await test('required attributes', async () => {
	assert.equal(
		await render(<FormCheckbox label="check" name="name" />),
		'<label class="c-label -check"><input type="checkbox" name="name"/><span class="c-label__text">check</span></label>',
	);
});

await test('value', async () => {
	assert.equal(
		await render(<FormCheckbox label="check" name="name" value="1" />),
		'<label class="c-label -check"><input type="checkbox" name="name" value="1"/><span class="c-label__text">check</span></label>',
	);
});

await test('checked', async () => {
	assert.equal(
		await render(<FormCheckbox label="check" name="name" value="1" checked={true} />),
		'<label class="c-label -check"><input type="checkbox" name="name" value="1" checked=""/><span class="c-label__text">check</span></label>',
	);
});

await test('jsClass', async () => {
	assert.equal(
		await render(<FormCheckbox label="check" name="name" value="1" jsClass={['js-class1', 'js-class2']} />),
		'<label class="c-label -check"><input class="js-class1 js-class2" type="checkbox" name="name" value="1"/><span class="c-label__text">check</span></label>',
	);
});
