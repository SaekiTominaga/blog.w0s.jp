import type { FC } from 'hono/jsx';

const FormFile: FC<{
	/* <input> 要素独自の属性 */
	name: string;
	accept?: string;
	multiple?: boolean | undefined;
	required?: boolean | undefined;

	/* グローバル属性 */
	id?: string;
	jsClass?: string[];
}> = async ({ name, accept, multiple, required, id, jsClass, ...rest }) => (
	<span>
		<input
			class={['c-input-file', ...(jsClass ?? [])].join(' ')}
			id={id}
			type="file"
			name={name}
			accept={accept}
			multiple={multiple}
			required={required}
			{...rest}
		/>
	</span>
);

export default FormFile;
