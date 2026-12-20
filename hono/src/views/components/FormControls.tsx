import type { FC, PropsWithChildren } from 'hono/jsx';

const FormControls: FC<PropsWithChildren<{ type?: 'radiogroup' | 'checkbox' | 'submit'; labelledby?: string }>> = async ({ children, type, ...rest }) => (
	<>
		{type === 'radiogroup' ? (
			<ul class="c-form-controls" role="radiogroup" {...rest}>
				{children}
			</ul>
		) : (
			<div class={`c-form-controls ${type !== undefined ? `-${type}` : ''}`} {...rest}>
				{children}
			</div>
		)}
	</>
);

export default FormControls;
