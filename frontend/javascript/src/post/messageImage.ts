import PaapiItemImageUrlParser from '@w0s/paapi-item-image-url-parser';
import { imageDimensionsFromStream } from 'image-dimensions';

/**
 * 本処理前に行う処理
 *
 * @param $template - 選択画像を表示する要素
 *
 * @returns ラジオボタンで選択された値（画像ファイル名 or 外部サービス URL）
 */
const pre = ($template: HTMLTemplateElement): string | undefined => {
	const { parentNode: $templateParent } = $template;
	if ($templateParent === null) {
		return undefined;
	}

	const $$targets = [...$templateParent.children].filter(($element) => $element !== $template);

	const selectedImageFilenameOrUrls = $$targets
		.map(($element): string | undefined => {
			const $radioChecked = $element.querySelector<HTMLInputElement>('input[type="radio" i]:checked');
			if ($radioChecked === null) {
				return undefined;
			}

			return $radioChecked.value;
		})
		.find((imageFilenameOrUrls) => imageFilenameOrUrls !== undefined);

	$$targets.forEach(($element) => {
		/* 要素をクリア */
		$element.remove();
	});

	return selectedImageFilenameOrUrls;
};

/**
 * 画像の寸法を取得する
 *
 * @param image - 画像リソースの場所
 *
 * @returns 画像寸法
 */
const getImageDimensions = async (image: string | URL | Request): Promise<{ width: number; height: number } | undefined> => {
	const { body } = await fetch(image);
	if (body === null) {
		return undefined;
	}

	const dimensions = await imageDimensionsFromStream(body);
	if (dimensions === undefined) {
		return undefined;
	}

	return {
		width: dimensions.width,
		height: dimensions.height,
	};
};

/**
 * 記事画像の寸法を入力欄にセットする
 *
 * @param $radio - ラジオボタン要素
 * @param targets - セットする対象要素
 */
const setImageDimensions = (
	$radio: HTMLInputElement,
	targets: Readonly<{
		imageWidth: HTMLInputElement; // 画像幅の入力コントロール
		imageHeight: HTMLInputElement; // 画像高さの入力コントロール
	}>,
): void => {
	const { imageWidth: $imageWidthCtrl, imageHeight: $imageHeightCtrl } = targets;

	if (!$radio.checked) {
		return;
	}

	const { imageWidth, imageHeight } = $radio.dataset;

	if (imageWidth !== undefined) {
		$imageWidthCtrl.value = imageWidth;
	}
	if (imageHeight !== undefined) {
		$imageHeightCtrl.value = imageHeight;
	}
};

/**
 * 記事を解析して画像情報を抜粋する
 *
 * @param elements - HTML 要素
 */
const messageImage = async (
	elements: Readonly<{
		preview: HTMLTemplateElement; // 本文プレビューを表示する要素
		image: HTMLTemplateElement; // 選択画像を表示する要素
		imageWidth: HTMLInputElement; // 画像幅の入力コントロール
		imageHeight: HTMLInputElement; // 画像高さの入力コントロール
	}>,
): Promise<void> => {
	const { preview: $previewTemplate, image: $selectImageTemplate, imageWidth: $imageWidthCtrl, imageHeight: $imageHeightCtrl } = elements;

	const selectedImageFilenameOrUrls = pre($selectImageTemplate);

	const $preview = $previewTemplate.nextElementSibling;
	if ($preview === null) {
		return;
	}

	/* 本文内のテキストから画像情報を抜き出す */
	const imageFileNames = [...$preview.querySelectorAll<HTMLImageElement>('img[src^="/entry/image/thumb/"]')].map(($image) => {
		const { pathname } = new URL($image.src);
		return pathname.slice(pathname.lastIndexOf('/') + 1, pathname.lastIndexOf('@')); // path/to/foo.jpg@d=640x480;q=60.avif → foo.jpg を抜き出す
	});
	const youtubeImageUrls = [...$preview.querySelectorAll<HTMLAnchorElement>('a[href^="https://www.youtube.com/watch?v="]')].map(
		(anchor) => `https://i1.ytimg.com/vi/${new URL(anchor.href).searchParams.get('v') ?? ''}/hqdefault.jpg`,
	);
	const amazonImageUrls = [...$preview.querySelectorAll<HTMLImageElement>('img[src^="https://m.media-amazon.com/images/"]')].map((image) => {
		const paapiItemImageUrlParser = new PaapiItemImageUrlParser(new URL(image.src));
		paapiItemImageUrlParser.removeSize();
		return paapiItemImageUrlParser.toString();
	});

	const imageFilenameOrUrls = [...imageFileNames, ...youtubeImageUrls, ...amazonImageUrls]; // 抽出した画像情報（ファイル名 or 外部サービス URL）

	const originalImageFilenameOrUrls = $selectImageTemplate.dataset['selected']; // 既存記事でもともと指定されていた画像（ファイル名 or 外部サービス URL）

	/* 画像を選択するラジオボタンを表示する */
	const $fragment = document.createDocumentFragment();
	for (const imageFilenameOrUrl of imageFilenameOrUrls) {
		const $templateClone = $selectImageTemplate.content.cloneNode(true) as HTMLElement;

		// oxlint-disable-next-line no-await-in-loop
		const imageDimensions = await getImageDimensions(URL.canParse(imageFilenameOrUrl) ? imageFilenameOrUrl : `/entry/image/${imageFilenameOrUrl}`);

		const $radio = $templateClone.querySelector<HTMLInputElement>('input[type="radio" i]');
		if ($radio !== null) {
			$radio.value = imageFilenameOrUrl;
			$radio.checked = imageFilenameOrUrl === selectedImageFilenameOrUrls || imageFilenameOrUrl === originalImageFilenameOrUrls;
			$radio.dataset['imageWidth'] = String(imageDimensions?.width ?? '');
			$radio.dataset['imageHeight'] = String(imageDimensions?.height ?? '');

			setImageDimensions($radio, {
				imageWidth: $imageWidthCtrl,
				imageHeight: $imageHeightCtrl,
			});
			$radio.addEventListener(
				'change',
				(event) => {
					setImageDimensions(event.currentTarget as HTMLInputElement, {
						imageWidth: $imageWidthCtrl,
						imageHeight: $imageHeightCtrl,
					});
				},
				{
					passive: true,
				},
			);
		}

		const $image = $templateClone.querySelector('img');
		if ($image !== null) {
			$image.src = URL.canParse(imageFilenameOrUrl) ? imageFilenameOrUrl : `/entry/image/thumb/${imageFilenameOrUrl}@d=1280x960;q=30.avif`;
			$image.alt = '';
			if (imageDimensions !== undefined) {
				$image.width = imageDimensions.width;
				$image.height = imageDimensions.height;
			}
		}

		const $imagePath = $templateClone.querySelector('.js-image-path');
		if ($imagePath !== null) {
			$imagePath.textContent = URL.canParse(imageFilenameOrUrl) ? new URL(imageFilenameOrUrl).host : imageFilenameOrUrl;
		}

		const $imageDimensions = $templateClone.querySelector('.js-image-dimensions');
		if ($imageDimensions !== null) {
			if (imageDimensions !== undefined) {
				$imageDimensions.textContent = `${imageDimensions.width}×${imageDimensions.height} px`;
			} else {
				$imageDimensions.innerHTML = `<strong lang="en">Image dimensions could not be retrieved</strong>`;
			}
		}

		$fragment.append($templateClone);
	}
	$selectImageTemplate.parentNode?.append($fragment);
};
export default messageImage;
