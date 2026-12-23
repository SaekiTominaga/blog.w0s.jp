import type { FC } from 'hono/jsx';

const PostSelectImage: FC<{ selected: string | undefined }> = async ({ selected }) => (
	<template id="js-select-image" data-selected={selected}>
		<li>
			<label class="p-post-select-image">
				<input type="radio" name="image" value="" data-image-width data-image-height />
				<img src="" alt="" width="" height="" />
				<span class="p-post-select-image__meta">
					<span class="js-image-dimensions"></span>
					<code class="js-image-path"></code>
				</span>
			</label>
		</li>
	</template>
);

export default PostSelectImage;
