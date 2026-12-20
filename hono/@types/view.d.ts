import type { Dayjs } from 'dayjs';

interface ImageExternalService {
	url: URL;
	width: number | undefined;
	height: number | undefined;
}

/* 画像 */
export interface Image {
	src1x: string;
	src2x?: string | undefined;
	width?: number | undefined;
	height?: number | undefined;
}

/* 構造化データ */
export interface StructuredData {
	title: string;
	titleMarked: string;
	datePublished: Dayjs;
	dateModified: Dayjs | undefined;
	description: string | undefined;
	image: ImageExternalService | undefined;
}

/* 記事データ */
export interface Entry {
	id: number;
	title: string;
	description: string | undefined;
	message: string;
	image: Image | undefined;
	registedAt: Dayjs;
	updatedAt?: Dayjs | undefined;
}

/* 記事データ（一覧表示用） */
export type ListEntry = Pick<Entry, 'id' | 'title' | 'image' | 'registedAt' | 'updatedAt'>;

/* 記事データ（登録時） */
export interface RegistEntry {
	id: number | undefined;
	title: string;
	description: string | undefined;
	message: string;
	categoryIds: string[] | undefined;
	imageInternal: string | undefined;
	imageExternal: URL | undefined;
	imageWidth: number | undefined;
	imageHeight: number | undefined;
	relationIds: string[] | undefined;
	public: boolean;
	social?: boolean;
	socialTags?: string[] | undefined;
	timestampUpdate?: boolean;
}

/* 記事データ（新着記事用） */
export type NewlyEntry = Pick<Entry, 'id' | 'title'>;

/* フィード用の記事データ */
export interface FeedEntry {
	id: number;
	title: string;
	description: string | undefined;
	message: string;
	updatedAt: Dayjs;
	update: boolean;
}

/* サイトマップ用の記事データ */
export interface SitemapEntry {
	id: number;
	updatedAt: Dayjs;
}

/* 記事カテゴリー */
export interface Category {
	id: string;
	name: string;
}

/* カテゴリーごとの記事件数 */
export interface EntryCountOfCategory {
	categoryName: string;
	count: number;
}

/* POST 送信の処理結果 */
export interface ProcessResult {
	success: boolean;
	message: string;
}
