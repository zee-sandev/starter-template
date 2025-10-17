import type { Context as HonoContext } from 'hono'

export type ORPCContext = {
  honoContext: HonoContext
  auth?: {
    userId: string
    tenantId: string
    email: string
  }
}

export type AuthedORPCContext = ORPCContext & {
  auth: {
    userId: string
    tenantId: string
    email: string
  }
}

export async function createContext({ honoContext }: { honoContext: HonoContext }) {
  // No auth configured
  return {
    honoContext: honoContext,
  }
}

export type Context = Awaited<ReturnType<typeof createContext>>
