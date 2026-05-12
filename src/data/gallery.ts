export type GalleryItem = {
	id: string;
	title: string;
	image: string;
	tags: string[];
	description?: string;
	alt?: string;
	position?: "top" | "center" | "bottom";
};

export type GalleryTag = {
	name: string;
	count: number;
	slug: string;
};

export const galleryItems: GalleryItem[] = [
	{
		id: "avatar-demo",
		title: "头像灵感",
		image: "assets/images/demo-avatar.png",
		tags: ["头像", "个人资料"],
		description: "适合放头像、OC、社交资料图之类的收藏。",
		alt: "Starry avatar illustration",
	},
	{
		id: "travel-cover",
		title: "旅途封面",
		image: "content/posts/guide/cover.jpeg",
		tags: ["旅游", "封面"],
		description: "旅行照片、路线记录、城市印象都可以归到这里。",
		alt: "Travel cover image",
	},
	{
		id: "site-banner",
		title: "站点横幅",
		image: "assets/images/demo-banner.png",
		tags: ["横幅", "素材"],
		description: "可以放博客横幅、背景图和其他视觉素材。",
		alt: "Site banner artwork",
	},
];

export function slugifyTag(tag: string): string {
	const slug = tag
		.trim()
		.toLowerCase()
		.replace(/\s+/g, "-")
		.replace(/[^\p{Letter}\p{Number}-]+/gu, "");

	return slug || "tag";
}

export function getGalleryTags(): GalleryTag[] {
	const countMap = new Map<string, number>();

	for (const item of galleryItems) {
		for (const tag of item.tags) {
			countMap.set(tag, (countMap.get(tag) ?? 0) + 1);
		}
	}

	return Array.from(countMap.entries())
		.map(([name, count]) => ({
			name,
			count,
			slug: slugifyTag(name),
		}))
		.sort((a, b) => a.name.localeCompare(b.name));
}

export function getGalleryItemsByTag(tag: string): GalleryItem[] {
	return galleryItems.filter((item) => item.tags.includes(tag));
}
