import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import FormResults from './FormResults.tsx';

await test('server side rendering', async (t) => {
	await test.test('no data', async () => {
		assert.equal(await render(<FormResults results={[]} />), '');
	});

	await test.test('multi data', async () => {
		assert.equal(
			await render(
				<FormResults
					results={[
						{
							success: true,
							message: 'message1',
						},
						{
							success: false,
							message: 'message2',
						},
					]}
				/>,
			),
			'<ul class="p-form-results"><li class="p-form-results__item"><span class="p-form-results__mark"><span class="c-form-result-mark -success ">✅</span></span><span class="p-form-results__message">message1</span></li><li class="p-form-results__item"><span class="p-form-results__mark"><span class="c-form-result-mark -error ">❌</span></span><span class="p-form-results__message">message2</span></li></ul>',
		);
	});
});

await test('JavaScript rendering', async () => {
	assert.equal(
		await render(<FormResults templateId="id" />),
		'<ul class="p-form-results" hidden=""><template id="id"><li class="p-form-results__item"><span class="p-form-results__mark"><span class="c-form-result-mark -success js-success">✅</span><span class="c-form-result-mark -error js-error">❌</span></span><span class="p-form-results__message js-message"></span></li></template></ul>',
	);
});
