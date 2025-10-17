import { z } from 'zod'

export const MeInputSchema = z.object({})

export type MeInput = z.infer<typeof MeInputSchema>

export const MeOutputSchema = z.object({
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    emailVerified: z.boolean(),
    image: z.string().nullable().optional(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
  session: z.object({
    id: z.string(),
    userId: z.string(),
    expiresAt: z.date(),
    activeOrganizationId: z.string().nullable().optional(),
  }),
  organizations: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      slug: z.string(),
      role: z.string(),
    })
  ),
})

export type MeOutput = z.infer<typeof MeOutputSchema>
