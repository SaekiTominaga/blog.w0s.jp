import type { FC } from 'hono/jsx';

const EntryCount: FC<{ value: number }> = async ({ value }) => (
	<data value={value} class="c-entry-count">
		<span class="c-entry-count__parenthesis">(</span>
		<span class="c-entry-count__num">{value}</span>件<span class="c-entry-count__parenthesis">)</span>
	</data>
);

export default EntryCount;
