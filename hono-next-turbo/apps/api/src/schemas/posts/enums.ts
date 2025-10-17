import { z } from 'zod'

/**
 * PostStatus enum schema
 * Represents the publication status of a post
 */
export const PostStatus = z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'])

export type PostStatus = z.infer<typeof PostStatus>
