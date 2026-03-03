export interface Review {
    id: string;
    author: string;
    content: string;
    rating?: number | null;
    createdAt: string;
}
