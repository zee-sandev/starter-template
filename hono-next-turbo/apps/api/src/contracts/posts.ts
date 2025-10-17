import { oc } from '@orpc/contract'
import {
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

export const list = oc
  .route({
    method: 'POST',
    path: '/posts',
    summary: 'List all posts',
    description: 'Retrieve a paginated list of posts with optional filters',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(ListPostsInput)
  .output(ListPostsOutput)

export const get = oc
  .route({
    method: 'GET',
    path: '/posts/:postId',
    summary: 'Get post by ID',
    description: 'Retrieve detailed information about a specific post',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(GetPostInput)
  .output(GetPostOutput)

export const create = oc
  .route({
    method: 'POST',
    path: '/posts/create',
    summary: 'Create a new post',
    description: 'Add a new post to the system',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(CreatePostInput)
  .output(CreatePostOutput)

export const update = oc
  .route({
    method: 'PUT',
    path: '/posts/:postId',
    summary: 'Update a post',
    description: 'Update an existing post',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(UpdatePostInput)
  .output(UpdatePostOutput)

export const remove = oc
  .route({
    method: 'DELETE',
    path: '/posts/:postId',
    summary: 'Delete a post',
    description: 'Delete a post from the system',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(DeletePostInput)
  .output(DeletePostOutput)

export const count = oc
  .route({
    method: 'POST',
    path: '/posts/count',
    summary: 'Count posts',
    description: 'Get the total count of posts with optional filters',
    tags: ['Posts'],
    deprecated: false,
  })
  .input(CountPostsInput)
  .output(CountPostsOutput)

export const posts = {
  list,
  get,
  create,
  update,
  delete: remove,
  count,
}
