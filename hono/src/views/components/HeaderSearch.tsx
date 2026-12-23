import type { FC } from 'hono/jsx';
import Search from './Search.tsx';

const HeaderSearch: FC<{ action: string; caption: string }> = async ({ action, caption }) => (
	<form action={action} class="p-header-search">
		<fieldset>
			<legend class="p-header-search__legend">{caption}</legend>
			<div class="p-header-search__ctrl">
				<Search />
			</div>
		</fieldset>
	</form>
);

export default HeaderSearch;
