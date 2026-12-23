import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Header from './Header.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Header>header</Header>), '<div class="l-content__header">header</div>');
});
