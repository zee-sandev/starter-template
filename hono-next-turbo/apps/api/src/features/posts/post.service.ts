import { postRepository } from './post.repository'
import { logger } from '@libs/logger'
import type { Posts } from '@generated/prisma'
import type { CreatePostInput, UpdatePostInput } from '@schemas/posts'
import type { PaginatedResultType } from 'common/types/paginated-result.type'

export const postService = {
  list: async (
    tenantId: string,
    authorId: string,
    page = 1,
    pageSize = 10,
    search?: string,
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  ): Promise<PaginatedResultType<Posts>> => {
    const [items, total] = await Promise.all([
      postRepository.list(tenantId, authorId, (page - 1) * pageSize, pageSize, search, status),
      postRepository.count(tenantId, authorId, search, status),
    ])

    logger.debug({ tenantId, authorId, page, pageSize, total }, 'Post service: list')

    return { items, page, pageSize, total }
  },

  getById: async (tenantId: string, authorId: string, postId: string): Promise<Posts> => {
    logger.debug({ tenantId, authorId, postId }, 'Post service: getById')

    const post = await postRepository.findById(tenantId, authorId, postId)
    if (!post) {
      throw new Error(`Post with id ${postId} not found`)
    }

    return post
  },

  create: async (tenantId: string, authorId: string, data: CreatePostInput): Promise<Posts> => {
    logger.info({ tenantId, authorId, title: data.title }, 'Post service: create')

    const post = await postRepository.create(tenantId, authorId, data)
    logger.info({ postId: post.postId, title: post.title }, 'Post created successfully')

    return post
  },

  update: async (
    tenantId: string,
    authorId: string,
    postId: string,
    data: Omit<UpdatePostInput, 'postId'>['data']
  ): Promise<Posts> => {
    logger.info({ tenantId, authorId, postId, data }, 'Post service: update')

    const post = await postRepository.findById(tenantId, authorId, postId)
    if (!post) {
      throw new Error(`Post with id ${postId} not found`)
    }

    const updated = await postRepository.update(tenantId, authorId, postId, data)
    logger.info({ postId, title: updated.title }, 'Post updated successfully')

    return updated
  },

  delete: async (tenantId: string, authorId: string, postId: string): Promise<void> => {
    logger.info({ tenantId, authorId, postId }, 'Post service: delete')

    const post = await postRepository.findById(tenantId, authorId, postId)
    if (!post) {
      throw new Error(`Post with id ${postId} not found`)
    }

    await postRepository.delete(tenantId, authorId, postId)
    logger.info({ postId, title: post.title }, 'Post deleted successfully')
  },

  count: async (
    tenantId: string,
    authorId: string,
    search?: string,
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  ): Promise<number> => {
    logger.debug({ tenantId, authorId, search, status }, 'Post service: count')

    return postRepository.count(tenantId, authorId, search, status)
  },
} as const
