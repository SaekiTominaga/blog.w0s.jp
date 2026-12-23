import type { FC } from 'hono/jsx';
import FormLabelIcon from './FormLabelIcon.tsx';

const FormLabel: FC<{
	for?: string;
	label: string;
	required?: boolean;
}> = async ({ for: labelFor, label, required }) => (
	<label for={labelFor} class="c-label">
		{label}
		{required !== undefined ? (
			<>
				{' '}
				<FormLabelIcon required={required} />
			</>
		) : undefined}
	</label>
);

export default FormLabel;
