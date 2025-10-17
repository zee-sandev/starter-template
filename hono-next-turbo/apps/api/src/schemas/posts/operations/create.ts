import { z } from 'zod'
import { Post } from '../entity'

export const CreatePostInput = Post.omit({
  postId: true,
  authorId: true,
  tenantId: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
}).describe('Input parameters for creating a new post')

export const CreatePostOutput = Post

export type CreatePostInput = z.infer<typeof CreatePostInput>
export type CreatePostOutput = z.infer<typeof CreatePostOutput>
