import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import MarkdownPreview from './MarkdownPreview.tsx';

await test('minimum attributes', async () => {
	assert.equal(
		await render(<MarkdownPreview previewLabel="label" />),
		'<div class="p-markdown-preview"><ul class="p-markdown-preview__messages" lang="en"><template id="js-markdown-messages"><li><span><span class="c-form-result-mark -info js-info">ℹ️</span><span class="c-form-result-mark -warning js-warning">⚠️</span></span><span><span class="js-line"></span>:<span class="js-column"></span></span><span><span class="js-reason"></span></span><span><a class="js-rule-id"></a></span></li></template></ul><div class="p-markdown-preview__preview"><section aria-label="label" class="l-entry"><template id="js-preview"><div class="l-entry__body"></div></template></section></div></div>',
	);
});
