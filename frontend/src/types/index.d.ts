export interface Post {
    id: number
    title: string
    content: string
    slug: string
    coverImage?: string
    createdAt: string
    updatedAt: string
    userId: number
    likesCount?: number
    commentsCount?: number
    User?: {
        id: number
        username: string
    }
    status?: string;
    viewsCount?: number;
}

export interface Community {
    id: string
    name: string
    description?: string
    membersCount: number
    avatarUrl?: string
}

export interface User {
    username: string
    id: string
    name: string
    email: string
}
