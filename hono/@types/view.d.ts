import type { Dayjs } from 'dayjs';

export interface ImageSrc {
	'1x': string;
	'2x'?: string;
}

export interface Entry {
	id: number;
	title: string;
	message?: string;
	description?: string | undefined;
	imageSrc: ImageSrc | undefined;
	imageWidth: number | undefined;
	imageHeight: number | undefined;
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
