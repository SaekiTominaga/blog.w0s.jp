import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentMain: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__body">{children}</div>;

export default ContentMain;
