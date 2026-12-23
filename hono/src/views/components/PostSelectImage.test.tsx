import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import PostSelectImage from './PostSelectImage.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(<PostSelectImage selected="foo.png" />),
		'<template id="js-select-image" data-selected="foo.png"><li><label class="p-post-select-image"><input type="radio" name="image" value="" data-image-width="true" data-image-height="true"/><img src="" alt="" width="" height=""/><span class="p-post-select-image__meta"><span class="js-image-dimensions"></span><code class="js-image-path"></code></span></label></li></template>',
	);
});
