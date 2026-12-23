import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../../util/jsx.ts';
import LinkButton from './LinkButton.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(
			<LinkButton linkHref="foo.html" iconFilename="bar.png">
				link
			</LinkButton>,
		),
		'<a href="foo.html" class="c-button "><img src="/image/icon/bar.png" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">link</span></a>',
	);
});

await test('type', async () => {
	assert.equal(
		await render(
			<LinkButton type="feed" linkHref="foo.html" iconFilename="bar.png">
				link
			</LinkButton>,
		),
		'<a href="foo.html" class="c-button -feed"><img src="/image/icon/bar.png" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">link</span></a>',
	);
});

await test('linkRel', async () => {
	assert.equal(
		await render(
			<LinkButton linkHref="foo.html" linkRel={['external', 'me']} iconFilename="bar.png">
				link
			</LinkButton>,
		),
		'<a href="foo.html" rel="external me" class="c-button "><img src="/image/icon/bar.png" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">link</span></a>',
	);
});

await test('linkType', async () => {
	assert.equal(
		await render(
			<LinkButton linkHref="foo.txt" linkType="text/plain" iconFilename="bar.png">
				link
			</LinkButton>,
		),
		'<a href="foo.txt" type="text/plain" class="c-button "><img src="/image/icon/bar.png" alt="" width="16" height="16" class="c-button__icon"/><span class="c-button__text">link</span></a>',
	);
});
