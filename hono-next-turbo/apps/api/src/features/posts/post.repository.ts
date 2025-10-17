import { prisma } from '@libs/prisma'
import type { Posts, Prisma } from '@generated/prisma'
import type { CreatePostInput, UpdatePostInput } from '@schemas/posts'

export type PostCreateData = CreatePostInput
export type PostUpdateData = Omit<UpdatePostInput, 'postId'>['data']

export const postRepository = {
  list: async (
    tenantId: string,
    authorId: string,
    skip = 0,
    take = 10,
    search?: string,
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  ): Promise<Posts[]> => {
    const where: Prisma.PostsWhereInput = {
      tenantId,
      authorId,
      ...(status && { status }),
      ...(search && {
        OR: [
          { title: { contains: search } }, // SQLite doesn't support mode: 'insensitive'
          { content: { contains: search } },
        ],
      }),
    }

    return prisma.posts.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    })
  },

  count: async (
    tenantId: string,
    authorId: string,
    search?: string,
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  ): Promise<number> => {
    const where: Prisma.PostsWhereInput = {
      tenantId,
      authorId,
      ...(status && { status }),
      ...(search && {
        OR: [
          { title: { contains: search } }, // SQLite doesn't support mode: 'insensitive'
          { content: { contains: search } },
        ],
      }),
    }

    return prisma.posts.count({ where })
  },

  findById: async (tenantId: string, authorId: string, postId: string): Promise<Posts | null> =>
    prisma.posts.findFirst({
      where: {
        postId,
        tenantId,
        authorId,
      },
    }),

  create: async (
    tenantId: string,
    authorId: string,
    data: PostCreateData
  ): Promise<Posts> => {
    // Verify user exists
    const userExists = await prisma.user.findUnique({
      where: { id: authorId },
    })

    if (!userExists) {
      throw new Error(
        `User with ID ${authorId} not found. This usually means the database was reset but you're using an old session. Please login again.`
      )
    }

    // Verify tenant exists
    const tenantExists = await prisma.tenants.findUnique({
      where: { tenantId },
    })

    if (!tenantExists) {
      throw new Error(
        `Tenant with ID ${tenantId} not found. This usually means the database was reset but you're using an old token. Please login again.`
      )
    }

    // Verify user has access to this tenant
    const userTenant = await prisma.usersTenants.findFirst({
      where: {
        userId: authorId,
        tenantId,
      },
    })

    if (!userTenant) {
      throw new Error(
        `User ${authorId} does not have access to tenant ${tenantId}. Please login again or contact your administrator.`
      )
    }

    const createData: Prisma.PostsCreateInput = {
      title: data.title,
      content: data.content,
      status: data.status,
      author: {
        connect: { id: authorId },
      },
      tenant: {
        connect: { tenantId },
      },
    }

    return prisma.posts.create({ data: createData })
  },

  update: async (
    tenantId: string,
    authorId: string,
    postId: string,
    data: PostUpdateData
  ): Promise<Posts> =>
    prisma.posts.update({
      where: {
        postId,
        tenantId,
        authorId,
      },
      data: data as Prisma.PostsUpdateInput,
    }),

  delete: async (tenantId: string, authorId: string, postId: string): Promise<Posts> =>
    prisma.posts.delete({
      where: {
        postId,
        tenantId,
        authorId,
      },
    }),
} as const
