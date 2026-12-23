import type { FC } from 'hono/jsx';

const FormLabelIcon: FC<{
	required: boolean | undefined;
}> = async ({ required }) => (
	<>
		{required === true ? <strong class={`c-label-icon -required`}>必須</strong> : undefined}
		{required === false ? <strong class={`c-label-icon -optional`}>任意</strong> : undefined}
	</>
);

export default FormLabelIcon;
