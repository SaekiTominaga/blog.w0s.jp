import type { FC, PropsWithChildren } from 'hono/jsx';

const ContentNav: FC<PropsWithChildren> = async ({ children }) => <div class="l-content__nav">{children}</div>;

export default ContentNav;
