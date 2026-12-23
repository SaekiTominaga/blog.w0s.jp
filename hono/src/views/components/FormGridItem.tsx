import type { FC, PropsWithChildren } from 'hono/jsx';
import type { JSX } from 'hono/jsx/jsx-runtime';

const FormGridItem: FC<PropsWithChildren<{ id?: string; disabled?: boolean; caption: string | JSX.Element; captionId?: string }>> = async ({
	children,
	id,
	disabled,
	caption,
	captionId,
}) => (
	<div class="p-form-grid__group">
		<fieldset id={id} disabled={disabled}>
			<legend class="p-form-grid__legend" id={captionId}>
				{caption}
			</legend>
			<div class="p-form-grid__contents">{children}</div>
		</fieldset>
	</div>
);

export default FormGridItem;
