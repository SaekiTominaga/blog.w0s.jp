import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Nav from './Nav.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Nav>nav</Nav>), '<div class="l-content__nav">nav</div>');
});
