import type { FC } from 'hono/jsx';

const FormResultMark: FC<{ type: 'success' | 'info' | 'warning' | 'error'; jsClass?: string }> = async ({ type, jsClass }) => (
	<span class={['c-form-result-mark', `-${type}`, jsClass].join(' ')}>
		{type === 'success' ? <>✅</> : undefined}
		{type === 'info' ? <>ℹ️</> : undefined}
		{type === 'warning' ? <>⚠️</> : undefined}
		{type === 'error' ? <>❌</> : undefined}
	</span>
);

export default FormResultMark;
