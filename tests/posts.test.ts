import { describe, it, expect, beforeEach } from "vitest";
import {
  createPost,
  formatPost,
  findPostById,
  getPostsByAuthor,
  countPostsByAuthor,
  resetPostId,
  type Post,
} from "../src/posts.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

beforeEach(() => {
  resetPostId();
});

//
// createPost
//
describe("createPost", () => {
  it("returns a post with the expected shape, types, and properties", () => {
    const post: Post = createPost({
      title: "Introduction to TDD",
      body: "Write the test first.",
      authorId: 1,
      tags: ["tdd", "vitest"],
    });

    // toMatchObject: partial object match
    expect(post).toMatchObject({
      title: "Introduction to TDD",
      body: "Write the test first.",
      authorId: 1,
    });

    // toBe + .not: primitive equality and negation
    expect(post.id).toBe(1);
    expect(post.id).not.toBe(0);

    // toBeDefined + toBeTypeOf: existence and JS runtime types
    expect(post.createdAt).toBeDefined();
    expect(post.id).toBeTypeOf("number");
    expect(post.createdAt).toBeTypeOf("string");

    // toEqual + toContain + toHaveLength + .not: arrays and substrings
    expect(post.tags).toEqual(["tdd", "vitest"]);
    expect(post.tags).toContain("tdd");
    expect(post.tags).not.toContain("python");
    expect(post.tags).toHaveLength(2);
    expect(post.body).toContain("test");

    // toHaveProperty (top-level and nested dot-notation) + toBeNull
    expect(post).toHaveProperty("title", "Introduction to TDD");
    expect(post).toHaveProperty("metadata.views", 0);
    expect(post.metadata.editedAt).toBeNull();
  });

  it("handles published status with truthy and falsy matchers", () => {
    const draftPost = createPost({
      title: "Draft Post",
      body: "Not published yet.",
      authorId: 1,
    });

    const publishedPost = createPost({
      title: "Live Post",
      body: "Visible to everyone.",
      authorId: 1,
      published: true,
    });

    // toBeFalsy + toBeTruthy
    expect(draftPost.published).toBeFalsy();
    expect(publishedPost.published).toBeTruthy();
  });

  it("throws an error when title is empty or not a string", () => {
    // toThrow
    expect(() =>
      createPost({
        title: "",
        body: "Missing title.",
        authorId: 1,
      })
    ).toThrow(ERROR_MESSAGES.postTitleError);

    expect(() =>
      createPost({
        title: undefined as unknown as string,
        body: "Invalid title type.",
        authorId: 1,
      })
    ).toThrow(ERROR_MESSAGES.postTitleError);
  });
});

//
// formatPost
//
describe("formatPost", () => {
  it("keeps only id, title, and authorId and omits body", () => {
    const post = createPost({
      title: "Clean Code",
      body: "Full article body here.",
      authorId: 2,
    });

    const formatted = formatPost(post);

    // toEqual + toBeUndefined
    expect(formatted).toEqual({
      id: 1,
      title: "Clean Code",
      authorId: 2,
    });
    expect((formatted as Partial<Post>).body).toBeUndefined();
  });
});

//
// findPostById
//
describe("findPostById", () => {
  it("returns the matching post or null when not found", () => {
    const posts: Post[] = [
      createPost({ title: "Post 1", body: "Body 1", authorId: 1 }),
      createPost({ title: "Post 2", body: "Body 2", authorId: 2 }),
    ];

    // toMatchObject + toBeNull
    expect(findPostById(posts, 1)).toMatchObject({ title: "Post 1" });
    expect(findPostById(posts, 999)).toBeNull();
  });
});

//
// getPostsByAuthor
//
describe("getPostsByAuthor", () => {
  it("returns all posts written by a given author", () => {
    const posts: Post[] = [
      createPost({ title: "TDD Basics", body: "Red Green Refactor", authorId: 1 }),
      createPost({ title: "Vitest Tips", body: "Use matchers", authorId: 1 }),
      createPost({ title: "Other Author", body: "Different user", authorId: 2 }),
    ];

    const authorPosts = getPostsByAuthor(posts, 1);

    // toHaveLength + toContainEqual
    expect(authorPosts).toHaveLength(2);
    expect(authorPosts).toContainEqual(
      expect.objectContaining({ title: "TDD Basics" })
    );
    expect(authorPosts).toContainEqual(
      expect.objectContaining({ title: "Vitest Tips" })
    );
  });
});

//
// countPostsByAuthor
//
describe("countPostsByAuthor", () => {
  it("counts posts for an author", () => {
    const posts: Post[] = [
      createPost({ title: "Post A", body: "Body A", authorId: 1 }),
      createPost({ title: "Post B", body: "Body B", authorId: 1 }),
    ];

    // toBeGreaterThan + toBe + toBeFalsy
    expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(1);
    expect(countPostsByAuthor(posts, 1)).toBe(2);
    expect(countPostsByAuthor(posts, 99)).toBeFalsy();
  });
});