import type { FC } from 'hono/jsx';

const FormErrors: FC<{ messages: string[] }> = async ({ messages }) => (
	<>
		{messages.length > 0 ? (
			<div class="p-form-errors">
				<p>
					<strong>{messages.length}個のエラーがあります。</strong>
				</p>

				<ul class="p-list">
					{messages.map(async (message) => (
						<li>{message}</li>
					))}
				</ul>
			</div>
		) : undefined}
	</>
);

export default FormErrors;
