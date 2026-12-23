import type { FC, PropsWithChildren } from 'hono/jsx';

const FormGrid: FC<PropsWithChildren> = async ({ children }) => <div class="p-form-grid">{children}</div>;

export default FormGrid;
