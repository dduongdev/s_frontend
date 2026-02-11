import { Media } from "./media.entity";

export interface Post {
    id: number;
    content: string;
    post: Post | null;
    authorName: string;
    authorAvatarUrl: string;
    authorUsername: string;
    createdAt: string;
    reactionsCount: number;
    sharesCount: number;
    commentsCount: number;
    medias: Media[];
}