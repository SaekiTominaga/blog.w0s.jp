import type { FC } from 'hono/jsx';

const EntryCount: FC<{ value: number }> = async ({ value }) => (
	<data value={value} class="c-entry-count">
		<span class="c-entry-count__num">{value}</span>件
	</data>
);

export default EntryCount;
