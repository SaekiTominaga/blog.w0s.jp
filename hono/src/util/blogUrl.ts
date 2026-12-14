import PaapiItemImageUrlParser from '@w0s/paapi-item-image-url-parser';
import type { ImageSrc } from '../../@types/view.js';

/**
 * 記事 URL を取得する
 *
 * @param id - 記事 ID
 * @param origin - オリジン
 *
 * @returns 記事 URL
 */
const getEntryUrl = (id: number, origin: string): string => `${origin}/entry/${String(id)}`;

/**
 * 画像 URL を取得する（`<img>` 要素用）
 *
 * @param base - ベースとなる画像ファイル名ないし URL
 * @param dimensions - 画像サイズ
 *
 * @returns HTML に出力する画像 URL
 */
const getImageUrl = (base: string | URL | undefined, dimensions: Readonly<{ width: number; height: number }>): ImageSrc | undefined => {
	if (base === undefined) {
		return undefined;
	}

	if (typeof base === 'string') {
		return {
			'1x': `/entry/image/thumb/${base}@d=${dimensions.width}x${dimensions.height};q=60.avif`,
			'2x': `/entry/image/thumb/${base}@d=${dimensions.width * 2}x${dimensions.height * 2};q=30.avif`,
		};
	}

	switch (base.origin) {
		case 'https://m.media-amazon.com': {
			/* Amazon */
			const paapi5ItemImageUrlParser = new PaapiItemImageUrlParser(base);

			paapi5ItemImageUrlParser.setSize(dimensions.height);
			const url1x = paapi5ItemImageUrlParser.getURL();

			paapi5ItemImageUrlParser.setSize(dimensions.height * 2);
			const url2x = paapi5ItemImageUrlParser.getURL();

			return {
				'1x': url1x.toString(),
				'2x': url2x.toString(),
			};
		}
		default:
	}

	return {
		'1x': base.toString(),
	};
};

/**
 * 画像 URL を取得する（OGP 用）
 *
 * @param base - ベースとなる画像ファイル名ないし URL
 * @param origin - オリジン
 *
 * @returns HTML に出力する画像 URL
 */
const getImageUrlOgp = (base: string | URL | undefined, origin: string): URL | undefined => {
	if (base === undefined) {
		return undefined;
	}

	if (typeof base === 'string') {
		return new URL(`${origin}/entry/image/${base}`);
	}

	return base;
};

export { getEntryUrl, getImageUrl, getImageUrlOgp };
