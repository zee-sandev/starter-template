import { Controller, Implement, Middleware } from '@outscope/orpc-hono'
import { auth as authContract } from '@contracts/auth'
import type {
  RegisterInput,
  RegisterOutput,
  LoginInput,
  LoginOutput,
  MeInput,
  MeOutput,
  LogoutInput,
  LogoutOutput,
} from '@schemas/auth'
import type { ORPCContext, AuthedORPCContext } from '@libs/orpc/context'
import { authMiddleware } from '@libs/orpc/orpc'
import { authService } from './auth.service'
import { authSerializer } from './auth.serializer'
import { handleControllerError } from '@libs/errors/error-handler'

@Controller()
export class AuthController {
  @Implement(authContract.register)
  async register(input: RegisterInput, _context: ORPCContext): Promise<RegisterOutput> {
    try {
      const result = await authService.register(input)
      const token = result.session.token
      return authSerializer.registerResultToOutput(result, token)
    } catch (error) {
      handleControllerError(error, 'AuthController.register')
    }
  }

  @Implement(authContract.login)
  async login(input: LoginInput, _context: ORPCContext): Promise<LoginOutput> {
    try {
      const result = await authService.login(input)
      const token = result.session.token
      return authSerializer.loginResultToOutput(result, token)
    } catch (error) {
      handleControllerError(error, 'AuthController.login')
    }
  }

  @Implement(authContract.me)
  @Middleware(authMiddleware)
  async me(_input: MeInput, context: AuthedORPCContext): Promise<MeOutput> {
    try {
      const userId = context.auth?.userId

      if (!userId) {
        throw new Error('Not authenticated')
      }

      const authHeader = context.honoContext?.req?.header('authorization')
      const sessionToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null

      if (!sessionToken) {
        throw new Error('No session token')
      }

      const result = await authService.me(userId, sessionToken)
      return authSerializer.meResultToOutput(result)
    } catch (error) {
      handleControllerError(error, 'AuthController.me')
    }
  }

  @Implement(authContract.logout)
  @Middleware(authMiddleware)
  async logout(_input: LogoutInput, context: AuthedORPCContext): Promise<LogoutOutput> {
    try {
      const authHeader = context.honoContext?.req?.header('authorization')
      const sessionToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null

      if (!sessionToken) {
        throw new Error('No session token')
      }

      await authService.logout(sessionToken)

      return {
        success: true,
      }
    } catch (error) {
      handleControllerError(error, 'AuthController.logout')
    }
  }
}
