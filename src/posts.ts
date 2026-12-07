import { ERROR_MESSAGES } from "./assets/error-messages.js";

export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
  published: boolean;
  metadata: {
    views: number;
    editedAt: string | null;
  };
};

export type CreatePostInput = {
  title: string;
  body: string;
  authorId: number;
  tags?: string[];
  published?: boolean;
};

let nextId = 1;

export function resetPostId(): void {
  nextId = 1;
}

export function createPost(input: CreatePostInput): Post {
  if (typeof input.title !== "string" || input.title.trim() === "") {
    throw new Error(ERROR_MESSAGES.postTitleError);
  }

  return {
    id: nextId++,
    title: input.title,
    body: input.body,
    authorId: input.authorId,
    tags: [...(input.tags ?? [])],
    createdAt: new Date().toISOString(),
    published: input.published ?? false,
    metadata: {
      views: 0,
      editedAt: null,
    },
  };
}

export function formatPost(
  post: Post
): Pick<Post, "id" | "title" | "authorId"> {
  return {
    id: post.id,
    title: post.title,
    authorId: post.authorId,
  };
}

export function findPostById(posts: Post[], id: number): Post | null {
  return posts.find((p) => p.id === id) ?? null;
}

export function getPostsByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter((p) => p.authorId === authorId);
}

export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return posts.filter((p) => p.authorId === authorId).length;
}