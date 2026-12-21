import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import type { FC } from 'hono/jsx';
import { render } from './jsx.ts';

const Sample: FC = async () => <p>sample</p>;

await test('render', async () => {
	assert.equal(await render(<Sample />), '<p>sample</p>');
});
