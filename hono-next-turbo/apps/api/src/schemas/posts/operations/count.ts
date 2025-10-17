import { z } from 'zod'
import { PostStatus } from '../enums'

export const CountPostsInput = z
  .object({
    search: z.string().optional().describe('Search term to filter posts by title or content'),
    status: PostStatus.optional().describe('Filter posts by status'),
  })
  .describe('Input parameters for counting posts')

export const CountPostsOutput = z
  .object({
    count: z.number().int().describe('Total number of posts matching the criteria'),
  })
  .describe('Output containing the count of posts')

export type CountPostsInput = z.infer<typeof CountPostsInput>
export type CountPostsOutput = z.infer<typeof CountPostsOutput>
