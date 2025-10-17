import { z } from 'zod'
import { Post } from '../entity'
import { PaginationInput, createPaginatedOutput } from '../../common/pagination'
import { PostStatus } from '../enums'

export const ListPostsInput = PaginationInput.extend({
  search: z.string().optional().describe('Search term to filter posts by title or content'),
  status: PostStatus.optional().describe('Filter posts by status'),
}).describe('Input parameters for listing posts')

export const ListPostsOutput = createPaginatedOutput(Post).describe('Paginated list of posts')

export type ListPostsInput = z.infer<typeof ListPostsInput>
export type ListPostsOutput = z.infer<typeof ListPostsOutput>
