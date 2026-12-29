import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Title from './Title.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Title>title</Title>), '<div class="l-content__title">title</div>');
});
