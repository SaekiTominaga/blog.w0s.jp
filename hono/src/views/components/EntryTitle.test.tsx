import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import EntryTitle from './EntryTitle.tsx';

await test('require attributes', async () => {
	assert.equal(await render(<EntryTitle>title</EntryTitle>), '<h1 class="p-entry-title">title</h1>');
});
