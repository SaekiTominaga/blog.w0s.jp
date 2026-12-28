import type { FC } from 'hono/jsx';
import Search from './Search.tsx';

const HeaderSearch: FC<{ action: string; caption: string }> = async ({ action, caption }) => (
	<form action={action} class="p-search">
		<fieldset>
			<legend class="p-search__legend">{caption}</legend>
			<div class="p-search__ctrl">
				<Search />
			</div>
		</fieldset>
	</form>
);

export default HeaderSearch;
