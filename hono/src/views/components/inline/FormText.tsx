import type { FC } from 'hono/jsx';

interface ElementParam {
	/* <input> 要素独自の属性 */
	type?: 'text' | 'search' | 'tel' | 'url' | 'email' | 'password' | 'date' | 'month' | 'week' | 'time' | 'datetime-local' | 'number' | undefined;
	name: string;
	value: string | undefined;
	disabled?: boolean | undefined;
	max?: number | undefined;
	min?: number | undefined;
	pattern?: string | undefined;
	readonly?: boolean | undefined;
	required?: boolean | undefined;
	title?: string | undefined;

	/* 視覚要素 */
	label?: string;
	note?: string | undefined;

	/* HTML グローバル属性 */
	id?: string | undefined;
	jsClass?: string[] | undefined;
}

const Input: FC<Omit<ElementParam, 'label'>> = async ({
	type,
	name,
	value,
	disabled,
	max,
	min,
	pattern,
	readonly,
	required,
	note,
	id,
	title,
	jsClass,
	...rest
}) => (
	<span>
		<input
			class={['c-input', ...(jsClass ?? [])].join(' ')}
			id={id}
			type={type}
			name={name}
			value={value}
			disabled={disabled}
			max={max}
			min={min}
			pattern={pattern}
			readonly={readonly}
			required={required}
			title={title}
			{...rest}
		/>
		{note !== undefined ? (
			<>
				{' '}
				<small>（{note}）</small>
			</>
		) : undefined}
	</span>
);

const FormText: FC<ElementParam> = async ({ type, name, value, disabled, max, min, pattern, readonly, required, label, note, id, title, jsClass, ...rest }) => (
	<>
		{label === undefined ? (
			<Input
				type={type}
				name={name}
				value={value}
				disabled={disabled}
				max={max}
				min={min}
				pattern={pattern}
				readonly={readonly}
				required={required}
				title={title}
				note={note}
				id={id}
				jsClass={jsClass}
				{...rest}
			/>
		) : (
			<label class="c-label -input">
				<span class="c-label__text">{label}</span>
				<Input
					type={type}
					name={name}
					value={value}
					disabled={disabled}
					max={max}
					min={min}
					pattern={pattern}
					readonly={readonly}
					required={required}
					title={title}
					note={note}
					id={id}
					jsClass={jsClass}
					{...rest}
				/>
			</label>
		)}
	</>
);

export default FormText;
