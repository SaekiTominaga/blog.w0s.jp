/**
 * 記事 URL を取得する
 *
 * @param id - 記事 ID
 * @param origin - オリジン
 *
 * @returns 記事 URL
 */
const getEntryUrl = (id: number, origin: string): string => `${origin}/entry/${String(id)}`;

export { getEntryUrl };
