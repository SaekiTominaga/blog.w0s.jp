import type { FC, PropsWithChildren } from 'hono/jsx';

const FormControls: FC<PropsWithChildren<{ type?: 'radiogroup' | 'checkbox' | 'submit' }>> = async ({ children, type, ...rest }) => (
	<>
		{type === 'radiogroup' ? (
			<ul class="c-form-controls" role="radiogroup" {...rest}>
				{children}
			</ul>
		) : (
			<div class={['c-form-controls', type !== undefined ? `-${type}` : undefined].join(' ')} {...rest}>
				{children}
			</div>
		)}
	</>
);

export default FormControls;
