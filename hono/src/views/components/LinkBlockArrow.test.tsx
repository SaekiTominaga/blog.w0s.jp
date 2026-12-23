import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import LinkBlockArrow from './LinkBlockArrow.tsx';

await test('link', async () => {
	assert.equal(
		await render(<LinkBlockArrow href="path/to" text="text" />),
		'<a href="path/to" class="c-link-block-arrow"><span class="c-link-block-arrow__text">text</span></a>',
	);
});

await test('self', async () => {
	assert.equal(
		await render(<LinkBlockArrow text="text" />),
		'<a aria-current="page" class="c-link-block-arrow"><span class="c-link-block-arrow__text">text</span></a>',
	);
});
