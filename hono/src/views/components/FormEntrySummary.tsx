import type { FC } from 'hono/jsx';

const FormEntrySummary: FC<{ templateId: string }> = async ({ templateId }) => (
	<ul class="p-form-entry-summary" hidden>
		<template id={templateId}>
			<li>
				<a class="js-anchor"></a>（<span class="js-registed"></span>）
			</li>
		</template>
	</ul>
);

export default FormEntrySummary;
