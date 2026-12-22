import type { FC, PropsWithChildren } from 'hono/jsx';

const FormControls: FC<PropsWithChildren<{ type?: 'radiogroup' | 'checkbox' | 'submit'; size?: 'full' }>> = async ({ children, type, size, ...rest }) => (
	<>
		{type === 'radiogroup' ? (
			<ul class={['c-form-controls', size !== undefined ? `-${size}` : undefined].join(' ')} role="radiogroup" {...rest}>
				{children}
			</ul>
		) : (
			<div class={['c-form-controls', type !== undefined ? `-${type}` : undefined, size !== undefined ? `-${size}` : undefined].join(' ')} {...rest}>
				{children}
			</div>
		)}
	</>
);

export default FormControls;
