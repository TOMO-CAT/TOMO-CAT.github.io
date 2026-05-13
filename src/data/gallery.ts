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

const avatarItems: GalleryItem[] = [
	{
		id: "avatar-1",
		title: "头像 1",
		image: "/assets/gallery/avatars/1.jpg",
		tags: ["头像"],
		alt: "Avatar 1",
	},
	{
		id: "avatar-2",
		title: "头像 2",
		image: "/assets/gallery/avatars/2.jpeg",
		tags: ["头像"],
		alt: "Avatar 2",
	},
	{
		id: "avatar-3",
		title: "头像 3",
		image: "/assets/gallery/avatars/3.png",
		tags: ["头像"],
		alt: "Avatar 3",
	},
	{
		id: "avatar-4",
		title: "头像 4",
		image: "/assets/gallery/avatars/4.png",
		tags: ["头像"],
		alt: "Avatar 4",
	},
	{
		id: "avatar-5",
		title: "头像 5",
		image: "/assets/gallery/avatars/5.jpg",
		tags: ["头像"],
		alt: "Avatar 5",
	},
	{
		id: "avatar-6",
		title: "头像 6",
		image: "/assets/gallery/avatars/6.png",
		tags: ["头像"],
		alt: "Avatar 6",
	},
	{
		id: "avatar-7",
		title: "头像 7",
		image: "/assets/gallery/avatars/7.jpg",
		tags: ["头像"],
		alt: "Avatar 7",
	},
];

export const galleryItems: GalleryItem[] = [
	{
		id: "tech-avatar",
		title: "技术头像",
		image: "/assets/tech-avatar.svg",
		tags: ["头像", "品牌"],
		description: "适合个人资料、站点作者区和工程笔记身份展示。",
		alt: "TOMO-CAT technical avatar",
	},
	{
		id: "writing-cover",
		title: "文章封面",
		image: "/assets/tech-banner.svg",
		tags: ["写作", "封面"],
		description: "用于长文、教程和阶段性复盘的封面素材。",
		alt: "Article cover image",
	},
	{
		id: "tech-banner",
		title: "站点横幅",
		image: "/assets/tech-banner.svg",
		tags: ["横幅", "品牌"],
		description: "低饱和深色网格，适合技术博客横幅和视觉背景。",
		alt: "Technical blog banner",
	},
	...avatarItems,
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
