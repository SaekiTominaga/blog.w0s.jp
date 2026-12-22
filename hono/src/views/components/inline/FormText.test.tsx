import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormText from './FormText.tsx';

await test('label', async () => {
	await test('no label', async () => {
		assert.equal(await render(<FormText name="name" value="1" />), '<span><input class="c-input" name="name" value="1"/></span>');
	});

	await test('in label', async () => {
		assert.equal(
			await render(<FormText label="text" name="name" value="1" />),
			'<label class="c-label -input"><span class="c-label__text">text</span><span><input class="c-input" name="name" value="1"/></span></label>',
		);
	});
});

await test('required attributes', async () => {
	assert.equal(await render(<FormText name="name" value="1" />), '<span><input class="c-input" name="name" value="1"/></span>');
});

await test('note', async () => {
	assert.equal(
		await render(<FormText note="note" name="name" value="1" />),
		'<span><input class="c-input" name="name" value="1"/> <small>（note）</small></span>',
	);
});

await test('type', async () => {
	assert.equal(await render(<FormText type="email" name="name" value="1" />), '<span><input class="c-input" type="email" name="name" value="1"/></span>');
});

await test('disabled', async () => {
	assert.equal(await render(<FormText name="name" value="1" disabled={true} />), '<span><input class="c-input" name="name" value="1" disabled=""/></span>');
});

await test('max', async () => {
	assert.equal(await render(<FormText name="name" value="1" max={1} />), '<span><input class="c-input" name="name" value="1" max="1"/></span>');
});

await test('min', async () => {
	assert.equal(await render(<FormText name="name" value="1" min={1} />), '<span><input class="c-input" name="name" value="1" min="1"/></span>');
});

await test('pattern', async () => {
	assert.equal(
		await render(<FormText name="name" value="1" pattern="pattern" />),
		'<span><input class="c-input" name="name" value="1" pattern="pattern"/></span>',
	);
});

await test('required', async () => {
	assert.equal(await render(<FormText name="name" value="1" required={true} />), '<span><input class="c-input" name="name" value="1" required=""/></span>');
});

await test('id', async () => {
	assert.equal(await render(<FormText name="name" value="1" id="id" />), '<span><input class="c-input" id="id" name="name" value="1"/></span>');
});

await test('title', async () => {
	assert.equal(await render(<FormText name="name" value="1" title="title" />), '<span><input class="c-input" name="name" value="1" title="title"/></span>');
});

await test('jsClass', async () => {
	assert.equal(
		await render(<FormText name="name" value="1" jsClass={['js-class1', 'js-class2']} />),
		'<span><input class="c-input js-class1 js-class2" name="name" value="1"/></span>',
	);
});
