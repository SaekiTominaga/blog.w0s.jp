import type { Dayjs } from 'dayjs';
import type { FC } from 'hono/jsx';

const EntryMeta: FC<{ registedAt: Dayjs; updatedAt?: Dayjs | undefined }> = async ({ registedAt, updatedAt }) => (
	<div class="c-entry-meta">
		<p>
			<span class="c-entry-meta__name">投稿</span>
			<span class="c-entry-meta__separator">:</span>
			<time class="c-entry-meta__value" datetime={registedAt.format('YYYY-MM-DDTHH:mm:ssZ')}>
				{registedAt.format('YYYY年M月D日')}
			</time>
		</p>
		{updatedAt !== undefined ? (
			<p>
				<span class="c-entry-meta__name">最終更新</span>
				<span class="c-entry-meta__separator">:</span>
				<time class="c-entry-meta__value" datetime={updatedAt.format('YYYY-MM-DDTHH:mm:ssZ')}>
					{updatedAt.format('YYYY年M月D日')}
				</time>
			</p>
		) : undefined}
	</div>
);

export default EntryMeta;
