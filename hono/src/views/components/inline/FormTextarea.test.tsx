import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import FormTextarea from './FormTextarea.tsx';

await test('required attributes', async () => {
	assert.equal(
		await render(<FormTextarea name="name" rows={5}></FormTextarea>),
		'<span><textarea class="c-textarea" name="name" data-rows="5"></textarea></span>',
	);
});

await test('required', async () => {
	assert.equal(
		await render(
			<FormTextarea name="name" required={true} rows={5}>
				textarea
			</FormTextarea>,
		),
		'<span><textarea class="c-textarea" name="name" required="" data-rows="5">textarea</textarea></span>',
	);
});

await test('id', async () => {
	assert.equal(
		await render(
			<FormTextarea name="name" rows={5} id="id">
				textarea
			</FormTextarea>,
		),
		'<span><textarea class="c-textarea" id="id" name="name" data-rows="5">textarea</textarea></span>',
	);
});

await test('jsClass', async () => {
	assert.equal(
		await render(
			<FormTextarea name="name" rows={5} jsClass={['js-class1', 'js-class2']}>
				textarea
			</FormTextarea>,
		),
		'<span><textarea class="c-textarea js-class1 js-class2" name="name" data-rows="5">textarea</textarea></span>',
	);
});
