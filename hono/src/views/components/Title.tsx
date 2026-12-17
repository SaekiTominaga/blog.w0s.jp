import type { FC } from 'hono/jsx';

const Title: FC = async (props) => (
	<div class="p-title">
		<h1>{props['children']}</h1>
	</div>
);

export default Title;
