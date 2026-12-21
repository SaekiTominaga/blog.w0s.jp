import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import Box from './Box.tsx';

await test('aside element', async () => {
	assert.equal(
		await render(
			<Box elementName="aside" id="id1" heading="heading" headingLevel={2}>
				box
			</Box>,
		),
		'<aside class="c-box" aria-labelledby="id1"><h2 class="c-box__hdg" id="id1">heading</h2>box</aside>',
	);
});

await test('section element', async () => {
	assert.equal(
		await render(
			<Box elementName="section" id="id2" heading="heading" headingLevel={3}>
				box
			</Box>,
		),
		'<section class="c-box" aria-labelledby="id2"><h3 class="c-box__hdg" id="id2">heading</h3>box</section>',
	);
});
