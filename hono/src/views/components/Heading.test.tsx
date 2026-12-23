import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import Heading from './Heading.tsx';

await test('minimum attributes', async () => {
	assert.equal(await render(<Heading headingLevel={2}>heading</Heading>), '<div class="p-hdg"><h2>heading</h2></div>');
});
