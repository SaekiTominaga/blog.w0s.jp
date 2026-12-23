import type { FC } from 'hono/jsx';
import type { Image } from '../../../../@types/view.js';

const EntryThumbnail: FC<{ image: Image | undefined }> = async ({ image }) => (
	<>
		{image !== undefined ? (
			<img src={image.src1x} srcset={image.src2x !== undefined ? `${image.src2x} 2x` : undefined} alt="" width={image.width} height={image.height} />
		) : (
			<img src="/image/noimage.svg" alt="" width="180" height="120" />
		)}
	</>
);

export default EntryThumbnail;
