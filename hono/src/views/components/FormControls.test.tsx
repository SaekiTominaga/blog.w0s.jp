import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormControls from './FormControls.tsx';

await test('no attribute', async () => {
	assert.equal(
		await render(
			<FormControls>
				<p></p>
			</FormControls>,
		),
		'<div class="c-form-controls  "><p></p></div>',
	);
});

await test('type', async (t) => {
	await t.test('checkbox', async () => {
		assert.equal(
			await render(
				<FormControls type="checkbox">
					<p></p>
				</FormControls>,
			),
			'<div class="c-form-controls -checkbox "><p></p></div>',
		);
	});

	await t.test('radiogroup', async () => {
		assert.equal(
			await render(
				<FormControls type="radiogroup">
					<li></li>
				</FormControls>,
			),
			'<ul class="c-form-controls " role="radiogroup"><li></li></ul>',
		);
	});
});

await test('size', async (t) => {
	await t.test('checkbox', async () => {
		assert.equal(
			await render(
				<FormControls type="checkbox" size="full">
					<p></p>
				</FormControls>,
			),
			'<div class="c-form-controls -checkbox -full"><p></p></div>',
		);
	});

	await t.test('radiogroup', async () => {
		assert.equal(
			await render(
				<FormControls type="radiogroup" size="full">
					<li></li>
				</FormControls>,
			),
			'<ul class="c-form-controls -full" role="radiogroup"><li></li></ul>',
		);
	});
});

await test('additional attributes', async () => {
	assert.equal(
		await render(
			<FormControls aria-labelledby="id">
				<p></p>
			</FormControls>,
		),
		'<div class="c-form-controls  " aria-labelledby="id"><p></p></div>',
	);
});
