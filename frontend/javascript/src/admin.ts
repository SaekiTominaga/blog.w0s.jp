import formBeforeUnloadConfirm from '@w0s/form-before-unload-confirm';
import formSubmitOverlay from '@w0s/form-submit-overlay';
import { escape } from '@w0s/html-escape';
import inputFilePreview from '@w0s/input-file-preview';
import { convert } from '@w0s/string-convert';
import type { MediaUploadData as ApiMediaUploadData, Post as ApiPost, PostData as ApiPostData } from '../../../@types/api.d.ts';
import entrySummary from './post/entrySummary.ts';
import messageImage from './post/messageImage.ts';
import messageTitle from './post/messageTitle.ts';
import preview from './post/preview.ts';
import reportJsError from './util/reportJsError.ts';
import { clear as templateClear, update as updateTemplate } from './util/template.ts';
import trustedTypes from './util/trustedTypes.ts';

if ('reportError' in globalThis) {
	/* JS エラーレポート */
	reportJsError();

	/* Trusted Types */
	trustedTypes();

	/* 入力値の変換 */
	document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.js-convert-trim').forEach(($formCtrl) => {
		$formCtrl.addEventListener(
			'change',
			() => {
				$formCtrl.value = convert($formCtrl.value, {
					trim: true,
				});
			},
			{ passive: true },
		);
	});

	try {
		/* ファイルアップロードでプレビュー画像を表示 */
		inputFilePreview(document.querySelectorAll('.js-input-file-preview'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* フォーム入力中にページが閉じられようとしたら確認メッセージを表示 */
		formBeforeUnloadConfirm(document.querySelectorAll('.js-form-beforeunload-confirm'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 送信ボタン2度押し防止 */
		formSubmitOverlay(document.querySelectorAll('.js-submit-overlay'));
	} catch (error) {
		reportError(error);
	}
}

/* disabled 制御 */
document.querySelectorAll<HTMLInputElement>('.js-disabled-control').forEach(($element) => {
	const targetIds = $element.dataset['targets']?.split(' ');

	$element.addEventListener(
		'change',
		() => {
			targetIds?.forEach((targetId) => {
				const $target = document.querySelector<
					HTMLButtonElement | HTMLFieldSetElement | HTMLInputElement | HTMLOptGroupElement | HTMLSelectElement | HTMLTextAreaElement
				>(`#${targetId}`);
				if ($target === null) {
					return;
				}

				$target.disabled = !$element.checked;
			});
		},
		{ passive: true },
	);
});

/**
 * 本文に関する処理
 *
 * @param elementSelector - 要素のセレクター
 * @param elementSelector.titleCtrl - タイトルの入力コントロール
 * @param elementSelector.messageCtrl - 本文の入力コントロール
 * @param elementSelector.imageWidthCtrl - 画像幅の入力コントロール
 * @param elementSelector.imageHeightCtrl - 画像高さの入力コントロール
 * @param elementSelector.markdownMessages - Markdown 変換結果のメッセージを表示する要素
 * @param elementSelector.preview - 本文プレビューを表示する要素
 * @param elementSelector.selectImage - 記事画像
 */
const messageCtrl = async (
	elementSelector: Readonly<{
		titleCtrl: string;
		messageCtrl: string;
		imageWidthCtrl: string;
		imageHeightCtrl: string;
		markdownMessages: string;
		preview: string;
		selectImage: string;
	}>,
) => {
	const $titleCtrl = document.querySelector(elementSelector.titleCtrl);
	if ($titleCtrl === null || !($titleCtrl instanceof HTMLInputElement)) {
		throw new Error(`\`${elementSelector.titleCtrl}\` is not HTMLInputElement`);
	}

	const $messageCtrl = document.querySelector(elementSelector.messageCtrl);
	if ($messageCtrl === null || !($messageCtrl instanceof HTMLTextAreaElement)) {
		throw new Error(`\`${elementSelector.messageCtrl}\` is not HTMLTextAreaElement`);
	}

	const $imageWidthCtrl = document.querySelector(elementSelector.imageWidthCtrl);
	if ($imageWidthCtrl === null || !($imageWidthCtrl instanceof HTMLInputElement)) {
		throw new Error(`\`${elementSelector.imageWidthCtrl}\` is not HTMLInputElement`);
	}
	const $imageHeightCtrl = document.querySelector(elementSelector.imageHeightCtrl);
	if ($imageHeightCtrl === null || !($imageHeightCtrl instanceof HTMLInputElement)) {
		throw new Error(`\`${elementSelector.imageHeightCtrl}\` is not HTMLInputElement`);
	}

	const $markdownMessages = document.querySelector(elementSelector.markdownMessages);
	if ($markdownMessages === null || !($markdownMessages instanceof HTMLTemplateElement)) {
		throw new Error(`\`${elementSelector.markdownMessages}\` is not HTMLTemplateElement`);
	}

	const $messagePreview = document.querySelector(elementSelector.preview);
	if ($messagePreview === null || !($messagePreview instanceof HTMLTemplateElement)) {
		throw new Error(`\`${elementSelector.preview}\` is not HTMLTemplateElement`);
	}

	const $selectImage = document.querySelector(elementSelector.selectImage);
	if ($selectImage === null || !($selectImage instanceof HTMLTemplateElement)) {
		throw new Error(`\`${elementSelector.selectImage}\` is not HTMLTemplateElement`);
	}

	const exec = async (): Promise<void> => {
		messageTitle({
			title: $titleCtrl,
			message: $messageCtrl,
		});

		await preview({
			ctrl: $messageCtrl,
			messages: $markdownMessages,
			preview: $messagePreview,
		});

		await messageImage({
			preview: $messagePreview,
			image: $selectImage,
			imageWidth: $imageWidthCtrl,
			imageHeight: $imageHeightCtrl,
		});
	};

	await exec();
	$messageCtrl.addEventListener(
		'change',
		() => {
			exec().catch((error: unknown) => {
				throw error;
			});
		},
		{ passive: true },
	);
};

/**
 * JavaScript からのフォーム送信
 *
 * @param endpoint - エンドポイント
 * @param elementSelector - 要素のセレクター
 * @param elementSelector.form - 送信フォーム
 * @param elementSelector.result - 実行結果を表示する要素
 * @param callback - コールバック関数
 * @param callback.successMessage - 正常時のメッセージを返す関数
 */
const formSubmitHook = <T extends ApiPostData>(
	endpoint: string,
	elementSelector: Readonly<{
		form: string;
		result: string;
	}>,
	callback?: Readonly<{
		successMessage?: (response: Readonly<T>) => string;
	}>,
): void => {
	// oxlint-disable-next-line unicorn/consistent-function-scoping
	const submitterStatus = ($submitter: HTMLElement | null, status?: 'loading'): void => {
		if ($submitter !== null) {
			$submitter.dataset['status'] = status ?? '';
		}
	};

	// oxlint-disable-next-line unicorn/consistent-function-scoping
	const errorDisplay = ($template: HTMLTemplateElement, message: string): void => {
		const $templateContent = $template.content.cloneNode(true) as HTMLElement;

		const $success = $templateContent.querySelector<HTMLElement>('.js-success');
		if ($success !== null) {
			$success.hidden = true;
		}

		const $message = $templateContent.querySelector<HTMLElement>('.js-message');
		if ($message !== null) {
			$message.textContent = message;
		}

		updateTemplate($template, $templateContent);
	};

	const $form = document.querySelector(elementSelector.form); // 送信フォーム
	if (!($form instanceof HTMLFormElement)) {
		throw new TypeError(`\`${elementSelector.form}\` is not HTMLFormElement`);
	}

	const $result = document.querySelector(elementSelector.result); // 実行結果を表示する要素
	if (!($result instanceof HTMLTemplateElement)) {
		throw new TypeError(`\`${elementSelector.result}\` is not HTMLTemplateElement`);
	}

	$form.addEventListener('submit', (ev: SubmitEvent) => {
		ev.preventDefault();

		const $target = ev.target as HTMLFormElement;
		const $submitter = ev.submitter;

		/* submit イベントを発生させた要素のステータスを変更 */
		submitterStatus($submitter, 'loading');

		/* いったんクリア */
		templateClear($result);

		fetch(endpoint, {
			method: $target.method,
			body: new FormData($target),
		})
			.then(async (response) => {
				if (!response.ok) {
					errorDisplay($result, `${String(response.status)} ${response.statusText}`.trim());
					return;
				}

				const responseJson = (await response.json()) as ApiPost;

				if ('error' in responseJson) {
					errorDisplay($result, response.statusText);
					return;
				}

				responseJson.forEach((result) => {
					const $templateContent = $result.content.cloneNode(true) as HTMLElement;

					const $success = $templateContent.querySelector<HTMLElement>('.js-success');
					if ($success !== null) {
						$success.hidden = !result.success;
					}

					const $error = $templateContent.querySelector<HTMLElement>('.js-error');
					if ($error !== null) {
						$error.hidden = result.success;
					}

					const $message = $templateContent.querySelector<HTMLElement>('.js-message');
					$message?.setHTMLUnsafe(callback?.successMessage !== undefined ? callback.successMessage(result as Readonly<T>) : result.message);

					updateTemplate($result, $templateContent);
				});
			})
			.catch((error: unknown) => {
				throw error;
			})
			.finally(() => {
				/* submit イベントを発生させた要素のステータスをリセットする */
				submitterStatus($submitter);
			});
	});
};

/* メディア登録 */
formSubmitHook(
	'/api/media',
	{
		form: '#js-media-form',
		result: '#js-media-result',
	},
	{
		successMessage: (result: Readonly<ApiMediaUploadData>): string =>
			`${escape(result.message)}: <code>${escape(result.filename)}</code>（サムネイル生成 ${escape(String(result.thumbnails?.length ?? 0))} 件）`,
	},
);

/* キャッシュクリア */
formSubmitHook('/api/clear', {
	form: '#js-clear-form',
	result: '#js-clear-result',
});

await Promise.all([
	/* 本文に関する処理 */
	messageCtrl({
		titleCtrl: '#fc-title',
		messageCtrl: '#fc-message',
		imageWidthCtrl: '#fc-image-width',
		imageHeightCtrl: '#fc-image-height',
		markdownMessages: '#js-markdown-messages',
		preview: '#js-preview',
		selectImage: '#js-select-image',
	}),

	/* 記事概要表示 */
	entrySummary(document.querySelectorAll('.js-entry-summary'), {
		load: false,
	}),
	entrySummary(document.querySelectorAll('.js-entry-summary-load'), {
		load: true,
	}),
]);
