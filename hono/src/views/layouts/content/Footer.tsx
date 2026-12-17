import type { FC } from 'hono/jsx';

const ContentFooter: FC = async (props) => <div class="l-content__footer">{props['children']}</div>;

export default ContentFooter;
