import type { ElementContent } from 'hast';
import { toString } from 'mdast-util-to-string';
import config from '../config.ts';

interface Icon {
	fileName: string; // アイコンのファイル名
	alt: string; // アイコンの代替テキスト
}

interface MetaType {
	mimeType: string;
	icon: Icon;
}

type MetaHost = Icon | string;

/**
 * リソースタイプ情報を取得
 *
 * @param url - リンク URL
 *
 * @returns リソースタイプ情報
 */
const getType = (url: URL): MetaType | undefined => {
	const { pathname } = url;

	/* PDFアイコン */
	if (pathname.endsWith('.pdf')) {
		return {
			mimeType: 'application/pdf',
			icon: {
				fileName: 'pdf.png',
				alt: 'PDF',
			},
		};
	}

	return undefined;
};

/**
 * ホスト情報を取得
 *
 * @param url - リンク URL
 * @param content - リンクテキスト
 *
 * @returns ホスト情報
 */
const getHost = (url: URL, content: string): MetaHost | undefined => {
	/* 絶対 URL 表記の場合は必要ない */
	if (new RegExp(`^${config.regexp.absoluteUrl}$`, 'v').test(content)) {
		return undefined;
	}

	const { hostname } = url;

	/* 外部サイトアイコン */
	const hostIcon = config.linkHostIcon.find((icon) => icon.host === hostname);
	if (hostIcon !== undefined) {
		return {
			fileName: hostIcon.fileName,
			alt: hostIcon.alt,
		};
	}

	return hostname;
};

/**
 * リンクのメタ情報を取得する
 *
 * @param mdContent - Markdown に書かれたリンクテキスト
 * @param mdPath - Markdown に書かれたリンクパス
 *
 * @returns リンク情報
 */
const getMeta = (
	mdContent: string,
	mdPath: string,
):
	| {
			href: string; // `href` 属性値
			external?: boolean; // 外部サイトか否か
			type?: MetaType | undefined; // リソースタイプ
			host?: MetaHost | undefined; // ホスト情報
	  }
	| undefined => {
	/* 絶対 URL */
	if (new RegExp(`^${config.regexp.absoluteUrl}$`, 'v').test(mdPath)) {
		const url = new URL(mdPath);

		if (new RegExp(`^https://www.amazon.[a-z]+(.[a-z]+)?/dp/${config.regexp.asin}$`, 'v').test(mdPath)) {
			/* Amazon 商品ページ */
			return {
				href: `${mdPath}/ref=nosim?tag=${config.amazonTrackingId}`, // https://affiliate.amazon.co.jp/help/node/topic/GP38PJ6EUR6PFBEC
				external: true,
				host: getHost(url, mdContent),
			};
		}

		return {
			href: mdPath,
			type: getType(url),
			external: !['w0s.jp', 'blog.w0s.jp'].includes(url.hostname),
			host: getHost(url, mdContent),
		};
	}

	/* 別記事へのリンク */
	const entryMatchGroups = new RegExp(`^(?<entryId>${config.regexp.entryId}(#.+)?)$`, 'v').exec(mdPath)?.groups;
	if (entryMatchGroups !== undefined) {
		const { entryId } = entryMatchGroups;

		if (entryId !== undefined) {
			return {
				href: `/entry/${mdPath}`,
			};
		}
	}

	/* ページ内リンク */
	const pageLinkMatchGroups = /^#(?<id>.+)/v.exec(mdPath)?.groups;
	if (pageLinkMatchGroups !== undefined) {
		const { id } = pageLinkMatchGroups;

		if (id !== undefined) {
			return {
				href: mdPath,
			};
		}
	}

	return undefined;
};

/**
 * リンク要素を組み立てる
 *
 * @param content - リンクテキスト
 * @param mdPath - Markdown に書かれたパス
 *
 * @returns リンク要素
 */
export const getLinkElements = (content: Readonly<ElementContent>[] | string, mdPath: string): ElementContent[] => {
	const meta = getMeta(typeof content === 'string' ? content : toString(content), mdPath);

	const elements: ElementContent[] = [
		{
			type: 'element',
			tagName: 'a',
			properties: {
				href: meta?.href,
				rel: meta?.external ? ['external'] : undefined,
				type: meta?.type?.mimeType,
			},
			children:
				typeof content === 'string'
					? [
							{
								type: 'text',
								value: content,
							},
						]
					: content,
		},
	];

	const linkMetaChildren: ElementContent[] = [];

	/* ファイルタイプアイコン */
	if (meta?.type !== undefined) {
		linkMetaChildren.push({
			type: 'element',
			tagName: 'img',
			properties: {
				src: `/image/icon/${meta.type.icon.fileName}`,
				alt: `(${meta.type.icon.alt})`,
				width: '16',
				height: '16',
			},
			children: [],
		});
	}

	/* ドメイン */
	if (meta?.external && meta.host !== undefined) {
		if (linkMetaChildren.length > 0) {
			linkMetaChildren.push({
				type: 'text',
				value: ' ',
			});
		}

		if (typeof meta.host === 'string') {
			linkMetaChildren.push(
				{
					type: 'text',
					value: '(',
				},
				{
					type: 'element',
					tagName: 'code',
					properties: {},
					children: [
						{
							type: 'text',
							value: meta.host,
						},
					],
				},
				{
					type: 'text',
					value: ')',
				},
			);
		} else {
			linkMetaChildren.push({
				type: 'element',
				tagName: 'img',
				properties: {
					src: `/image/icon/${meta.host.fileName}`,
					alt: `(${meta.host.alt})`,
					width: '16',
					height: '16',
				},
				children: [],
			});
		}

		if (linkMetaChildren.length > 0) {
			elements.push({
				type: 'element',
				tagName: 'small',
				properties: {
					className: ['c-link-meta'],
				},
				children: linkMetaChildren,
			});
		}
	}

	return elements;
};
