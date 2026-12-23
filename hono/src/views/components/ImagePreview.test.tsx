import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import ImagePreview from './ImagePreview.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(<ImagePreview templateId="id1" outputFor="id2" />),
		'<ul class="p-image-preview"><template id="id1"><li><output for="id2"></output></li></template></ul>',
	);
});
