import type { FC } from 'hono/jsx';
import type { ProcessResult } from '../../../@types/view.d.ts';

const FormResults: FC<{ results?: ProcessResult[]; templateId?: string }> = async ({ results, templateId }) => (
	<>
		{results !== undefined ? (
			<>
				{results.length > 0 ? (
					<ul class="p-form-results">
						{results.map(async (result) => (
							<li class="p-form-results__item">
								<span class="p-form-results__mark">
									{result.success ? <span class="c-form-result-mark -success">✔</span> : <span class="c-form-result-mark -error">⚠</span>}
								</span>
								<span class="p-form-results__message">{result.message}</span>
							</li>
						))}
					</ul>
				) : undefined}
			</>
		) : (
			<ul class="p-form-results" hidden>
				<template id={templateId}>
					<li class="p-form-results__item">
						<span class="p-form-results__mark">
							<span class="c-form-result-mark -success js-success">✔</span>
							<span class="c-form-result-mark -error js-error">⚠</span>
						</span>
						<span class="p-form-results__message js-message"></span>
					</li>
				</template>
			</ul>
		)}
	</>
);

export default FormResults;
