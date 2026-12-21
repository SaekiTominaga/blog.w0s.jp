import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import EntryCount from './EntryCount.tsx';

await test('value', async () => {
	assert.equal(
		await render(<EntryCount value={10} />),
		'<data value="10" class="c-entry-count"><span class="c-entry-count__parenthesis">(</span><span class="c-entry-count__num">10</span>件<span class="c-entry-count__parenthesis">)</span></data>',
	);
});
