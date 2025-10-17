import type { Posts } from '@generated/prisma'
import type { Post } from '@schemas/posts'

const modelToEntityOutput = (model: Posts): Post => ({
  postId: model.postId,
  title: model.title,
  content: model.content,
  status: model.status,
  authorId: model.authorId,
  tenantId: model.tenantId,
  publishedAt: model.publishedAt,
  createdAt: model.createdAt,
  updatedAt: model.updatedAt,
})

export const postSerializer = {
  modelToEntityOutput,
}
