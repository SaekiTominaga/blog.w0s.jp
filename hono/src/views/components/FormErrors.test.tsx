import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormErrors from './FormErrors.tsx';

await test('no data', async () => {
	assert.equal(await render(<FormErrors messages={[]} />), '');
});

await test('multi errors', async () => {
	assert.equal(
		await render(<FormErrors messages={['message1', 'message2']} />),
		'<div class="p-form-errors"><p><strong>2個のエラーがあります。</strong></p><ul class="p-list"><li>message1</li><li>message2</li></ul></div>',
	);
});
