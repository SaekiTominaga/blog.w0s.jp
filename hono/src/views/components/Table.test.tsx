import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import Table from './Table.tsx';

await test('no attribute', async () => {
	assert.equal(
		await render(
			<Table>
				<thead>
					<tr>
						<th scope="col">th</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td></td>
					</tr>
				</tbody>
			</Table>,
		),
		'<table class="p-table"><thead><tr><th scope="col">th</th></tr></thead><tbody><tr><td></td></tr></tbody></table>',
	);
});
