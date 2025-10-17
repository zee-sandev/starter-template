import { z } from 'zod'
import { PostStatus } from './enums'
import type { Posts } from '@generated/prisma'

/**
 * Post entity schema
 * Represents a complete post object with all properties
 * Generated from Prisma Posts model
 */
export const Post = z
  .object({
    postId: z.string().describe('Unique identifier for the post'),
    title: z.string().describe('Title of the post'),
    content: z.string().describe('Content of the post'),
    status: PostStatus.describe('Publication status of the post'),
    authorId: z.string().describe('User ID of the author'),
    tenantId: z.string().describe('Tenant ID'),
    publishedAt: z.coerce.date().nullable().describe('Timestamp when post was published'),
    createdAt: z.coerce.date().describe('Timestamp when post was created'),
    updatedAt: z.coerce.date().describe('Timestamp when post was last updated'),
  } satisfies Record<keyof Posts, z.ZodTypeAny>)
  .describe('Post object')

export type Post = z.infer<typeof Post>
