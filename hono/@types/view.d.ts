import type { Dayjs } from 'dayjs';

interface ImageExternalService {
	url: URL;
	width: number | undefined;
	height: number | undefined;
}

export interface Image {
	src1x: string;
	src2x?: string | undefined;
	width?: number | undefined;
	height?: number | undefined;
}

export interface Entry {
	id: number;
	title: string;
	message?: string;
	description?: string | undefined;
	image: Image | undefined;
	registedAt: Dayjs;
	updatedAt?: Dayjs | undefined;
}

export interface Category {
	id: string;
	name: string;
}

export interface FeedEntry {
	id: number;
	title: string;
	description: string | undefined;
	message: string;
	updatedAt: Dayjs;
	update: boolean;
}

export interface SitemapEntry {
	id: number;
	updatedAt: Dayjs;
}

export interface NewlyEntry {
	id: number;
	title: string;
}

export interface StructuredData {
	title: string;
	titleMarked: string;
	datePublished: Dayjs;
	dateModified: Dayjs | undefined;
	description: string | undefined;
	image: ImageExternalService | undefined;
}
