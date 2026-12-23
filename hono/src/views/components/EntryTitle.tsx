import type { FC, PropsWithChildren } from 'hono/jsx';

const EntryTitle: FC<PropsWithChildren> = async ({ children }) => <h1 class="p-entry-title">{children}</h1>;

export default EntryTitle;
