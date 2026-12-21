import type { JSX } from 'hono/jsx/jsx-runtime';
import { renderToReadableStream } from 'hono/jsx/streaming';

/**
 * JSX 要素を HTML 文字列に変換する（JSX ファイルのテストで使用）
 *
 * @param jsx - JSX 要素
 *
 * @returns HTML 文字列
 */
const render = (jsx: JSX.Element): Promise<string> => new Response(renderToReadableStream(jsx)).text();

export { render };
