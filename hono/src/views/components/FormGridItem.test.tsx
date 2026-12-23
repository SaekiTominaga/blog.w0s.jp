import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormGridItem from './FormGridItem.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(
			<FormGridItem caption="caption">
				<label>
					input
					<input />
				</label>
			</FormGridItem>,
		),
		'<div class="p-form-grid__group"><fieldset><legend class="p-form-grid__legend">caption</legend><div class="p-form-grid__contents"><label>input<input/></label></div></fieldset></div>',
	);
});

await test('id', async () => {
	assert.equal(
		await render(
			<FormGridItem id="id" caption="caption">
				<label>
					input
					<input />
				</label>
			</FormGridItem>,
		),
		'<div class="p-form-grid__group"><fieldset id="id"><legend class="p-form-grid__legend">caption</legend><div class="p-form-grid__contents"><label>input<input/></label></div></fieldset></div>',
	);
});

await test('disabled', async () => {
	assert.equal(
		await render(
			<FormGridItem disabled={true} caption="caption">
				<label>
					input
					<input />
				</label>
			</FormGridItem>,
		),
		'<div class="p-form-grid__group"><fieldset disabled=""><legend class="p-form-grid__legend">caption</legend><div class="p-form-grid__contents"><label>input<input/></label></div></fieldset></div>',
	);
});

await test('captionId', async () => {
	assert.equal(
		await render(
			<FormGridItem caption="caption" captionId="caption-id">
				<label>
					input
					<input />
				</label>
			</FormGridItem>,
		),
		'<div class="p-form-grid__group"><fieldset><legend class="p-form-grid__legend" id="caption-id">caption</legend><div class="p-form-grid__contents"><label>input<input/></label></div></fieldset></div>',
	);
});
