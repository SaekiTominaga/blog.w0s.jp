import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import Title from './Title.tsx';

await test('require attributes', async () => {
	assert.equal(await render(<Title>title</Title>), '<div class="p-title"><h1>title</h1></div>');
});
