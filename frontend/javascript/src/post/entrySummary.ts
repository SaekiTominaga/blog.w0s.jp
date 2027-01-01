import type { EntrySummary as ApiResponse, Problem } from '../../../../@types/api.d.ts';
import { clear as templateClear, update as updateTemplate } from '../util/template.ts';

const exec = async ($ctrl: HTMLInputElement, $output: HTMLTemplateElement): Promise<void> => {
	const entryIds = $ctrl.value.split(',').filter((entryId) => entryId !== '');
	if (entryIds.length === 0) {
		templateClear($output);
		return;
	}

	const urlSearchParams = new URLSearchParams();
	entryIds.forEach((entryId) => {
		urlSearchParams.append('id', entryId);
	});

	const response = await fetch(`/api/summary?${urlSearchParams.toString()}`);

	templateClear($output);

	if (response.headers.get('Content-Type') === 'application/problem+json') {
		const responseJson = (await response.json()) as Problem;

		const $templateContent = $output.content.cloneNode(true) as HTMLElement;

		$templateContent
			.querySelector('li')
			?.setHTMLUnsafe(`<strong>${String(response.status)} ${response.statusText}: ${responseJson.detail ?? responseJson.title}</strong>`);

		updateTemplate($output, $templateContent);

		return;
	}

	const responseJson = (await response.json()) as ApiResponse[];
	responseJson.forEach((data) => {
		const $templateContent = $output.content.cloneNode(true) as HTMLElement;

		const { id, title, registed } = data;

		if (title === undefined || registed === undefined) {
			const $li = $templateContent.querySelector('li');
			$li?.setHTMLUnsafe(`<strong>記事 ID ${String(id)} は存在しないか非公開</strong>`);
		} else {
			const $anchor = $templateContent.querySelector<HTMLAnchorElement>('.js-anchor');
			if ($anchor !== null) {
				$anchor.href = `/entry/${String(id)}`;
				$anchor.textContent = title;
			}

			const $registed = $templateContent.querySelector('.js-registed');
			if ($registed !== null) {
				const registedDate = new Date(registed);
				$registed.textContent = `${String(registedDate.getFullYear())}年${String(registedDate.getMonth() + 1)}月${String(registedDate.getDate())}日`;
			}
		}

		updateTemplate($output, $templateContent);
	});
};

/**
 * 記事の概要情報を取得して表示する
 *
 * @param $ctrls - 記事 ID の入力欄
 * @param options - オプション
 * @param options.load - ページロード時の処理を行うかどうか
 */
const entrySummary = async (
	$ctrls: NodeListOf<Element>,
	options: Readonly<{
		load: boolean;
	}>,
): Promise<void> => {
	await Promise.all(
		[...$ctrls].map(async ($ctrl) => {
			if (!($ctrl instanceof HTMLInputElement)) {
				throw new TypeError('Element must be a `HTMLInputElement`');
			}

			const outputId = $ctrl.dataset['output'];
			if (outputId === undefined) {
				throw new Error('The `data-output` attribute is not set');
			}
			const $output = document.querySelector(`#${CSS.escape(outputId)}`);
			if ($output === null) {
				throw new Error(`Element \`#${outputId}\` not found`);
			}
			if (!($output instanceof HTMLTemplateElement)) {
				throw new TypeError(`Element \`#${outputId}\` must be a \`HTMLTemplateElement\``);
			}

			if (options.load) {
				await exec($ctrl, $output);
			}
			$ctrl.addEventListener(
				'change',
				() => {
					exec($ctrl, $output).catch((error: unknown) => {
						throw error;
					});
				},
				{ passive: true },
			);
		}),
	);
};
export default entrySummary;
