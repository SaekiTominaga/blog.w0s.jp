import type { FC, PropsWithChildren } from 'hono/jsx';

const Table: FC<PropsWithChildren> = async ({ children }) => <table class="p-table">{children}</table>;

export default Table;
