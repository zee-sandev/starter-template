import { z } from 'zod'

export const DeletePostInput = z
  .object({
    postId: z.string().describe('The ID of the post to delete'),
  })
  .describe('Input parameters for deleting a post')

export const DeletePostOutput = z
  .object({
    success: z.boolean().describe('Whether the deletion was successful'),
  })
  .describe('Output confirming deletion')

export type DeletePostInput = z.infer<typeof DeletePostInput>
export type DeletePostOutput = z.infer<typeof DeletePostOutput>
