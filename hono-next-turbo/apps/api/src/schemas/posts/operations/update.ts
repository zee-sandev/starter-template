import { z } from 'zod'
import { Post } from '../entity'

export const UpdatePostInput = z
  .object({
    postId: z.string().describe('The ID of the post to update'),
    data: Post.omit({
      postId: true,
      authorId: true,
      tenantId: true,
      createdAt: true,
      updatedAt: true,
    })
      .partial()
      .describe('Fields to update'),
  })
  .describe('Input parameters for updating a post')

export const UpdatePostOutput = Post

export type UpdatePostInput = z.infer<typeof UpdatePostInput>
export type UpdatePostOutput = z.infer<typeof UpdatePostOutput>
