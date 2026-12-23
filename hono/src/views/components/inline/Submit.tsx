import type { FC, PropsWithChildren } from 'hono/jsx';

const Submit: FC<PropsWithChildren> = async ({ children }) => <button class="c-submit">{children}</button>;

export default Submit;
