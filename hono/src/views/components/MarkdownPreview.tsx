import type { FC } from 'hono/jsx';
import FormResultMark from './inline/FormResultMark.tsx';

const MarkdownPreview: FC<{ previewLabel: string }> = async ({ previewLabel }) => (
	<div class="p-markdown-preview">
		<ul class="p-markdown-preview__messages" lang="en">
			<template id="js-markdown-messages">
				<li>
					<span>
						<FormResultMark type="info" jsClass="js-info" />
						<FormResultMark type="warning" jsClass="js-warning" />
					</span>
					<span>
						<span class="js-line"></span>:<span class="js-column"></span>
					</span>
					<span>
						<span class="js-reason"></span>
					</span>
					<span>
						<a class="js-rule-id"></a>
					</span>
				</li>
			</template>
		</ul>

		<div class="p-markdown-preview__preview">
			<section aria-label={previewLabel} class="l-entry">
				<template id="js-preview">
					<div class="l-entry__body"></div>
				</template>
			</section>
		</div>
	</div>
);

export default MarkdownPreview;
