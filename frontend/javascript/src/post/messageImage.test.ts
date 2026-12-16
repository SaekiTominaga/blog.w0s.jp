import { strict as assert } from 'node:assert';
import { before, test } from 'node:test';
import { JSDOM } from 'jsdom';
import sharp from 'sharp';
import messageImage from './messageImage.ts';

before(() => {
	globalThis.document = new JSDOM().window.document;
});

await test('init clear', async () => {
	const { document } = new JSDOM(`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
</div>

<div>
	<template id="select-image"></template>
	<div>
		<input type="radio" id="target" />
	</div>
</div>
`).window;

	assert.equal(document.querySelectorAll('#target').length, 1);

	const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
	const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

	await messageImage({
		preview: $previewTemplate,
		image: $selectImageTemplate,
		imageWidth: document.createElement('input'),
		imageHeight: document.createElement('input'),
	});

	assert.equal(document.querySelectorAll('#target').length, 0);
});

await test('message analysis', async (t) => {
	before(() => {
		t.mock.method(globalThis, 'fetch', async () => {
			const image = sharp({
				create: {
					width: 360,
					height: 240,
					channels: 3,
					background: '#ffffff',
				},
			}).jpeg({ quality: 1 });

			return new Response(await image.toBuffer());
		});
	});

	await t.test('image file', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="">
		<input type="radio" />
		<img />
		<span class="js-image-path"></span>
		<span class="js-image-dimensions"></span>
	</template>
</div>
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $parent = $selectImageTemplate.parentElement!;
		const $radio = $parent.querySelector<HTMLInputElement>('input[type="radio" i]')!;
		const $image = $parent.querySelector<HTMLImageElement>('img')!;
		const $imagePath = $parent.querySelector<HTMLElement>('.js-image-path')!;
		const $imageDimensions = $parent.querySelector<HTMLElement>('.js-image-dimensions')!;

		assert.equal($radio.value, 'foo.jpg');
		assert.equal($radio.checked, false);
		assert.equal($radio.dataset['imageWidth'], '360');
		assert.equal($radio.dataset['imageHeight'], '240');

		assert.equal($image.src, 'http://example.com/entry/image/thumb/foo.jpg@d=1280x960;q=30.avif');
		assert.equal($image.alt, '');
		assert.equal($image.width, 360);
		assert.equal($image.height, 240);

		assert.equal($imagePath.textContent, 'foo.jpg');
		assert.equal($imageDimensions.textContent, '360×240 px');
	});

	await t.test('YouTube', async () => {
		const { document } = new JSDOM(`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<a href="https://www.youtube.com/watch?v=foo"></a>
	</div>
</div>

<div>
	<template id="select-image" data-selected="">
		<input type="radio" />
		<img />
		<span class="js-image-path"></span>
		<span class="js-image-dimensions"></span>
	</template>
</div>
`).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $parent = $selectImageTemplate.parentElement!;
		const $radio = $parent.querySelector<HTMLInputElement>('input[type="radio" i]')!;
		const $image = $parent.querySelector<HTMLImageElement>('img')!;
		const $imagePath = $parent.querySelector<HTMLElement>('.js-image-path')!;
		const $imageDimensions = $parent.querySelector<HTMLElement>('.js-image-dimensions')!;

		assert.equal($radio.value, 'https://i1.ytimg.com/vi/foo/hqdefault.jpg');
		assert.equal($radio.checked, false);
		assert.equal($radio.dataset['imageWidth'], '360');
		assert.equal($radio.dataset['imageHeight'], '240');

		assert.equal($image.src, 'https://i1.ytimg.com/vi/foo/hqdefault.jpg');
		assert.equal($image.alt, '');
		assert.equal($image.width, 360);
		assert.equal($image.height, 240);

		assert.equal($imagePath.textContent, 'i1.ytimg.com');
		assert.equal($imageDimensions.textContent, '360×240 px');
	});

	await t.test('Amazon', async () => {
		const { document } = new JSDOM(`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="https://m.media-amazon.com/images/I/foo._SL320_.jpg" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="">
		<input type="radio" />
		<img />
		<span class="js-image-path"></span>
		<span class="js-image-dimensions"></span>
	</template>
</div>
`).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $parent = $selectImageTemplate.parentElement!;
		const $radio = $parent.querySelector<HTMLInputElement>('input[type="radio" i]')!;
		const $image = $parent.querySelector<HTMLImageElement>('img')!;
		const $imagePath = $parent.querySelector<HTMLElement>('.js-image-path')!;
		const $imageDimensions = $parent.querySelector<HTMLElement>('.js-image-dimensions')!;

		assert.equal($radio.value, 'https://m.media-amazon.com/images/I/foo.jpg');
		assert.equal($radio.checked, false);
		assert.equal($radio.dataset['imageWidth'], '360');
		assert.equal($radio.dataset['imageHeight'], '240');

		assert.equal($image.src, 'https://m.media-amazon.com/images/I/foo.jpg');
		assert.equal($image.alt, '');
		assert.equal($image.width, 360);
		assert.equal($image.height, 240);

		assert.equal($imagePath.textContent, 'm.media-amazon.com');
		assert.equal($imageDimensions.textContent, '360×240 px');
	});
});

await test('fetch error', async (t) => {
	before(() => {
		t.mock.method(globalThis, 'fetch', () => new Response());
	});

	await t.test('image file', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="">
		<input type="radio" />
		<img />
		<span class="js-image-path"></span>
		<span class="js-image-dimensions"></span>
	</template>
</div>
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $parent = $selectImageTemplate.parentElement!;
		const $radio = $parent.querySelector<HTMLInputElement>('input[type="radio" i]')!;
		const $image = $parent.querySelector<HTMLImageElement>('img')!;
		const $imageDimensions = $parent.querySelector<HTMLElement>('.js-image-dimensions')!;

		assert.equal($radio.dataset['imageWidth'], '');
		assert.equal($radio.dataset['imageHeight'], '');

		assert.equal($image.getAttribute('width'), null);
		assert.equal($image.getAttribute('hetght'), null);

		assert.equal($imageDimensions.innerHTML, '<strong lang="en">Image dimensions could not be retrieved</strong>');
	});
});

await test('selected', async (t) => {
	before(() => {
		t.mock.method(globalThis, 'fetch', async () => {
			const image = sharp({
				create: {
					width: 360,
					height: 240,
					channels: 3,
					background: '#ffffff',
				},
			}).jpeg({ quality: 1 });

			return new Response(await image.toBuffer());
		});
	});

	await t.test('different file name', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="bar.jpg">
		<input type="radio" />
		<img />
	</template>
</div>
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $radio = $selectImageTemplate.parentElement!.querySelector<HTMLInputElement>('input[type="radio" i]')!;

		assert.equal($radio.value, 'foo.jpg');
		assert.equal($radio.checked, false);
	});

	await t.test('same file name', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="foo.jpg">
		<input type="radio" />
		<img />
	</template>
</div>
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $radio = $selectImageTemplate.parentElement!.querySelector<HTMLInputElement>('input[type="radio" i]')!;

		assert.equal($radio.value, 'foo.jpg');
		assert.equal($radio.checked, true);
	});

	await t.test('checked attribute', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image">
		<input type="radio" />
		<img />
	</template>
	<div>
		<input type="radio" value="foo.jpg" checked="" />
	</div>
</div>
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: document.createElement('input'),
			imageHeight: document.createElement('input'),
		});

		const $radio = $selectImageTemplate.parentElement!.querySelector<HTMLInputElement>('input[type="radio" i]')!;

		assert.equal($radio.value, 'foo.jpg');
		assert.equal($radio.checked, true);
	});
});

await test('change event', async (t) => {
	before(() => {
		t.mock.method(globalThis, 'fetch', async (input: string | URL | Request) => {
			const image = sharp({
				create:
					input === '/entry/image/foo.jpg'
						? {
								width: 360,
								height: 240,
								channels: 3,
								background: '#ffffff',
							}
						: {
								width: 361,
								height: 241,
								channels: 3,
								background: '#ffffff',
							},
			}).jpeg({ quality: 1 });

			return new Response(await image.toBuffer());
		});
	});

	await t.test('foo.jpg → bar.jpg', async () => {
		const { document } = new JSDOM(
			`
<!DOCTYPE html>
<div>
	<template id="message-preview"></template>
	<div>
		<img src="/entry/image/thumb/foo.jpg@d=360x240;q=60.avif" />
		<img src="/entry/image/thumb/bar.jpg@d=361x241;q=60.avif" />
	</div>
</div>

<div>
	<template id="select-image" data-selected="foo.jpg">
		<input type="radio" />
		<img />
		<span class="js-image-path"></span>
		<span class="js-image-dimensions"></span>
	</template>
</div>

<input id="fc-image-width" /><input id="fc-image-height" />
`,
			{ url: 'http://example.com' },
		).window;

		const $previewTemplate = document.querySelector<HTMLTemplateElement>('#message-preview')!;
		const $selectImageTemplate = document.querySelector<HTMLTemplateElement>('#select-image')!;
		const $imageWidth = document.querySelector<HTMLInputElement>('#fc-image-width')!;
		const $imageHeight = document.querySelector<HTMLInputElement>('#fc-image-height')!;

		await messageImage({
			preview: $previewTemplate,
			image: $selectImageTemplate,
			imageWidth: $imageWidth,
			imageHeight: $imageHeight,
		});

		assert.equal($imageWidth.value, '360');
		assert.equal($imageHeight.value, '240');

		const $radioBar = document.querySelector<HTMLInputElement>('input[type="radio" i][value="bar.jpg"]')!;
		const { MouseEvent } = $radioBar.ownerDocument.defaultView!;
		$radioBar.dispatchEvent(new MouseEvent('click'));

		assert.equal($imageWidth.value, '361');
		assert.equal($imageHeight.value, '241');
	});
});
