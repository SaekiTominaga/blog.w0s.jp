import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentTitle: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__title">{children}</div>;

export default ContentTitle;
