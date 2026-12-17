import type { FC } from 'hono/jsx';

const ContentMain: FC = async (props) => <div class="l-content__body">{props['children']}</div>;

export default ContentMain;
