import type { FC, PropsWithChildren } from 'hono/jsx';

const ImagePreview: FC<PropsWithChildren<{ templateId: string; outputFor: string }>> = async ({ children, templateId, outputFor }) => (
	<ul class="p-image-preview">
		<template id={templateId}>
			<li>
				<output for={outputFor}>{children}</output>
			</li>
		</template>
	</ul>
);

export default ImagePreview;
