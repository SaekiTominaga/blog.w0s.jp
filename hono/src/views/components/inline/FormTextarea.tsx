import type { FC, PropsWithChildren } from 'hono/jsx';

const FormTextarea: FC<
	PropsWithChildren<{
		/* <input> 要素独自の属性 */
		name: string;
		required?: boolean | undefined;
		rows: number;

		/* グローバル属性 */
		id?: string;
		jsClass?: string[];
	}>
> = async ({ children, name, required, rows, id, jsClass }) => (
	<span>
		<textarea class={['c-textarea', ...(jsClass ?? [])].join(' ')} id={id} name={name} required={required} data-rows={rows}>
			{children}
		</textarea>
	</span>
);

export default FormTextarea;
