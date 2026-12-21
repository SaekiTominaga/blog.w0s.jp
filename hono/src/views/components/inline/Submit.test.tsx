import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Submit from './Submit.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Submit>submit</Submit>), '<button class="c-submit">submit</button>');
});
