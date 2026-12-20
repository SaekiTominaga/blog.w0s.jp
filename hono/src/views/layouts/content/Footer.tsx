import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentFooter: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__footer">{children}</div>;

export default ContentFooter;
