import type { VFileMessage } from 'vfile-message';

/* RFC 9457 */
export interface Problem {
	type?: string | undefined;
	status?: number | undefined;
	title: string;
	detail?: string | undefined;
	instance?: string | undefined;
}

/* 記事概要 */
export interface EntrySummary {
	id: number;
	title: string | undefined;
	registed: string | undefined;
	updated: string | undefined;
}

/* 本文プレビュー */
export interface Preview {
	html: string;
	messages: VFileMessage[];
}

/* POST 送信の共通オブジェクト */
export interface PostData {
	success: boolean;
	message: string;
}
export type Post = PostData[];

/* メディア登録 */
export type MediaUploadData = PostData & {
	filename: string;
	thumbnails?: string[];
};
export type MediaUpload = MediaUploadData[];
