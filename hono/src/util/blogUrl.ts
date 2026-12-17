import PaapiItemImageUrlParser from '@w0s/paapi-item-image-url-parser';
import type { Image } from '../../@types/view.js';
import { getDimensions } from './image.ts';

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
 * @param base - ベースとなる画像
 * @param thumb - リサイズ後の画像サイズ
 *
 * @returns HTML に出力する画像 URL
 */
const getThumbImage = (
	base: Readonly<{
		filenameOrUrl: string | URL | undefined;
		width: number | undefined;
		height: number | undefined;
	}>,
	thumb: Readonly<{
		maxWidth: number;
		maxHeight: number;
	}>,
): Image | undefined => {
	if (base.filenameOrUrl === undefined) {
		return undefined;
	}

	const dimensions =
		base.width !== undefined && base.height !== undefined
			? getDimensions(
					{
						width: base.width,
						height: base.height,
					},
					{
						maxWidth: thumb.maxWidth,
						maxHeight: thumb.maxHeight,
					},
				)
			: undefined;

	if (typeof base.filenameOrUrl === 'string') {
		return {
			src1x: `/entry/image/thumb/${base.filenameOrUrl}@d=${thumb.maxWidth}x${thumb.maxHeight};q=60.avif`,
			src2x: `/entry/image/thumb/${base.filenameOrUrl}@d=${thumb.maxWidth * 2}x${thumb.maxHeight * 2};q=30.avif`,
			width: dimensions?.width,
			height: dimensions?.height,
		};
	}

	switch (base.filenameOrUrl.origin) {
		case 'https://m.media-amazon.com': {
			/* Amazon */
			const paapi5ItemImageUrlParser = new PaapiItemImageUrlParser(base.filenameOrUrl);

			paapi5ItemImageUrlParser.setSize(thumb.maxHeight);
			const url1x = paapi5ItemImageUrlParser.getURL();

			paapi5ItemImageUrlParser.setSize(thumb.maxHeight * 2);
			const url2x = paapi5ItemImageUrlParser.getURL();

			return {
				src1x: url1x.toString(),
				src2x: url2x.toString(),
				width: dimensions?.width,
				height: dimensions?.height,
			};
		}
		default:
	}

	return {
		src1x: base.filenameOrUrl.toString(),
		width: dimensions?.width,
		height: dimensions?.height,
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

export { getEntryUrl, getThumbImage, getImageUrlOgp };
