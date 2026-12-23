import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import EntryThumbnail from './EntryThumbnail.tsx';

await test('minimum properties', async () => {
	assert.equal(
		await render(
			<EntryThumbnail
				image={{
					src1x: 'image.png',
				}}
			/>,
		),
		'<img src="image.png" alt=""/>',
	);
});

await test('all properties', async () => {
	assert.equal(
		await render(
			<EntryThumbnail
				image={{
					src1x: 'image.png',
					src2x: 'image@2x.png',
					width: 100,
					height: 120,
				}}
			/>,
		),
		'<img src="image.png" srcset="image@2x.png 2x" alt="" width="100" height="120"/>',
	);
});

await test('no image', async () => {
	assert.equal(await render(<EntryThumbnail image={undefined} />), '<img src="/image/noimage.svg" alt="" width="180" height="120"/>');
});
