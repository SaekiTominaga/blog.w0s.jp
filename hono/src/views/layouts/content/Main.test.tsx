import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import Main from './Main.tsx';

await test('no attribute', async () => {
	assert.equal(await render(<Main>main</Main>), '<div class="l-content__body">main</div>');
});
