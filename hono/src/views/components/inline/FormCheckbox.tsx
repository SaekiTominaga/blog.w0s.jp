import type { FC } from 'hono/jsx';

const FormCheckbox: FC<{
	/* 視覚要素 */
	label: string;

	/* <input> 要素独自の属性 */
	name: string;
	value?: string;
	checked?: boolean | undefined;

	/* グローバル属性 */
	jsClass?: string[];
}> = async ({ label, name, value, checked, jsClass, ...rest }) => (
	<label class="c-label -check">
		<input class={jsClass !== undefined ? jsClass.join(' ') : undefined} type="checkbox" name={name} value={value} checked={checked} {...rest} />
		<span class="c-label__text">{label}</span>
	</label>
);

export default FormCheckbox;
