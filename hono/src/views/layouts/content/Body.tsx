import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentBody: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__body">{children}</div>;

export default ContentBody;
