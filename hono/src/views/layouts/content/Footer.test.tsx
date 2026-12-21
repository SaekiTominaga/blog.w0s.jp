import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Footer from './Footer.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Footer>footer</Footer>), '<div class="l-content__footer">footer</div>');
});
