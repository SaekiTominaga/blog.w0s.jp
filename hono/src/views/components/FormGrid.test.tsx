import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormGrid from './FormGrid.tsx';

await test('no attribute', async () => {
	assert.equal(
		await render(
			<FormGrid>
				<p>text</p>
			</FormGrid>,
		),
		'<div class="p-form-grid"><p>text</p></div>',
	);
});
