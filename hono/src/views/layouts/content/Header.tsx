import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentHeader: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__header">{children}</div>;

export default ContentHeader;
