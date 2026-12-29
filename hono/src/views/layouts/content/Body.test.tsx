import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Body from './Body.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Body>body</Body>), '<div class="l-content__body">body</div>');
});
