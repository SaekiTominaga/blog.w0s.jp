import type { FC } from 'hono/jsx';

const ContentHeader: FC = async (props) => <div class="l-content__header">{props['children']}</div>;

export default ContentHeader;
