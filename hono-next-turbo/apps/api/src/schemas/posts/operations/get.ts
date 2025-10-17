import { z } from 'zod'
import { Post } from '../entity'

export const GetPostInput = z
  .object({
    postId: z.string().describe('The ID of the post to retrieve'),
  })
  .describe('Input parameters for retrieving a post')

export const GetPostOutput = Post

export type GetPostInput = z.infer<typeof GetPostInput>
export type GetPostOutput = z.infer<typeof GetPostOutput>
