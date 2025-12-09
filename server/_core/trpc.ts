import { initTRPC, TRPCError } from '@trpc/server';
import { Context } from './context';
import { ZodError } from 'zod';

const t = initTRPC.context<Context>().create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

/**
 * Create a router
 * @link https://trpc.io/docs/router
 */
export const router = t.router;

/**
 * Create an unprotected procedure
 * @link https://trpc.io/docs/procedures
 */
export const publicProcedure = t.procedure;

/**
 * Create a protected procedure
 * Requires user to be authenticated
 */
export const protectedProcedure = t.procedure.use(async (opts) => {
  const { ctx } = opts;

  if (!ctx.isAuthenticated || !ctx.user) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'Você precisa estar autenticado para acessar este recurso',
    });
  }

  return opts.next({
    ctx: {
      ...ctx,
      user: ctx.user, // Garantir que user existe
    },
  });
});

/**
 * Create a procedure that requires specific role
 */
export const roleProcedure = (allowedRoles: string[]) =>
  protectedProcedure.use(async (opts) => {
    const { ctx } = opts;

    if (!allowedRoles.includes(ctx.user?.role || '')) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'Você não tem permissão para acessar este recurso',
      });
    }

    return opts.next();
  });

/**
 * Create a procedure that requires clinic context
 */
export const clinicProcedure = protectedProcedure.use(async (opts) => {
  const { ctx } = opts;

  if (!ctx.clinicId) {
    throw new TRPCError({
      code: 'BAD_REQUEST',
      message: 'Clínica não especificada. Use header X-Clinic-ID',
    });
  }

  return opts.next();
});
