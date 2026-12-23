import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { render } from '../../util/jsx.ts';
import HeaderSearch from './HeaderSearch.tsx';

await test('label', async () => {
	assert.equal(
		await render(<HeaderSearch action="/search" caption="caption" />),
		'<form action="/search" class="p-header-search"><fieldset><legend class="p-header-search__legend">caption</legend><div class="p-header-search__ctrl"><p class="c-search"><input type="hidden" name="site" value="blog"/><select name="engine" class="c-search__engine js-search-engine" title="検索エンジン" data-storage-key="search-engine"><button><selectedcontent></selectedcontent></button><option value="google"><span class="c-search__content"><img src="/image/icon/google.png" alt="" width="16" height="16"/><span class="c-search__content-text">Google</span></span></option><option value="bing"><span class="c-search__content"><img src="/image/icon/bing.png" alt="" width="16" height="16"/><span class="c-search__content-text">Bing</span></span></option><option value="yahoo"><span class="c-search__content"><img src="/image/icon/yahoo.png" alt="" width="16" height="16"/><span class="c-search__content-text">Yahoo! JAPAN</span></span></option><option value="ddg"><span class="c-search__content"><img src="/image/icon/duckduckgo.svg" alt="" width="16" height="16"/><span class="c-search__content-text">DuckDuckGo</span></span></option></select><input type="search" name="q" required="" title="キーワード" class="c-search__query"/><button class="c-search__submit"><svg role="img" aria-labelledby="header-search-button"><title id="header-search-button">検索</title><use href="/image/icon/search.svg#icon"></use></svg></button></p></div></fieldset></form>',
	);
});
