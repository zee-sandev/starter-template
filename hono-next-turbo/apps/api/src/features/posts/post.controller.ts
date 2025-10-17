import { Controller, Implement, Middleware } from '@outscope/orpc-hono'
import { posts } from '@contracts/posts'
import { authMiddleware } from '@libs/orpc/orpc'
import { postService } from './post.service'
import type { AuthedORPCContext } from '@libs/orpc/context'
import type {
  ListPostsInput,
  ListPostsOutput,
  GetPostInput,
  GetPostOutput,
  CreatePostInput,
  CreatePostOutput,
  UpdatePostInput,
  UpdatePostOutput,
  DeletePostInput,
  DeletePostOutput,
  CountPostsInput,
  CountPostsOutput,
} from '@schemas/posts'
import { postSerializer } from './post.serializer'
import { handleControllerError } from '@libs/errors/error-handler'

@Controller()
@Middleware(authMiddleware)
export class PostController {
  @Implement(posts.list)
  async list(input: ListPostsInput, context: AuthedORPCContext): Promise<ListPostsOutput> {
    try {
      const result = await postService.list(
        context.auth.tenantId,
        context.auth.userId,
        input.page,
        input.pageSize,
        input.search,
        input.status
      )

      return {
        items: result.items.map(postSerializer.modelToEntityOutput),
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
      }
    } catch (error) {
      handleControllerError(error, 'PostController.list')
    }
  }

  @Implement(posts.get)
  async get(input: GetPostInput, context: AuthedORPCContext): Promise<GetPostOutput> {
    try {
      const post = await postService.getById(context.auth.tenantId, context.auth.userId, input.postId)
      return postSerializer.modelToEntityOutput(post)
    } catch (error) {
      handleControllerError(error, 'PostController.get')
    }
  }

  @Implement(posts.create)
  async create(input: CreatePostInput, context: AuthedORPCContext): Promise<CreatePostOutput> {
    try {
      const post = await postService.create(context.auth.tenantId, context.auth.userId, input)
      return postSerializer.modelToEntityOutput(post)
    } catch (error) {
      handleControllerError(error, 'PostController.create')
    }
  }

  @Implement(posts.update)
  async update(input: UpdatePostInput, context: AuthedORPCContext): Promise<UpdatePostOutput> {
    try {
      const { postId, data } = input
      const post = await postService.update(context.auth.tenantId, context.auth.userId, postId, data)
      return postSerializer.modelToEntityOutput(post)
    } catch (error) {
      handleControllerError(error, 'PostController.update')
    }
  }

  @Implement(posts.delete)
  async delete(input: DeletePostInput, context: AuthedORPCContext): Promise<DeletePostOutput> {
    try {
      await postService.delete(context.auth.tenantId, context.auth.userId, input.postId)
      return {
        success: true,
      }
    } catch (error) {
      handleControllerError(error, 'PostController.delete')
    }
  }

  @Implement(posts.count)
  async count(input: CountPostsInput, context: AuthedORPCContext): Promise<CountPostsOutput> {
    try {
      const count = await postService.count(
        context.auth.tenantId,
        context.auth.userId,
        input.search,
        input.status
      )

      return {
        count,
      }
    } catch (error) {
      handleControllerError(error, 'PostController.count')
    }
  }
}
