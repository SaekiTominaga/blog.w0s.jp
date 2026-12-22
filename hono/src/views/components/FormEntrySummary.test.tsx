import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormEntrySummary from './FormEntrySummary.tsx';

await test('no data', async () => {
	assert.equal(
		await render(<FormEntrySummary templateId="id" />),
		'<ul class="p-form-entry-summary" hidden=""><template id="id"><li><a class="js-anchor"></a>（<span class="js-registed"></span>）</li></template></ul>',
	);
});
