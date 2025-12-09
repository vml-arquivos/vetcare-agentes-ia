import { router, publicProcedure, protectedProcedure } from '../_core/trpc';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import { SignJWT } from 'jose';
import { db } from '../_core/db';
import { users, usuario_clinica_acesso, clinicas } from '../../drizzle/schema';
import { eq, and } from 'drizzle-orm';
import { TRPCError } from '@trpc/server';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'seu_jwt_secret_super_seguro_aqui_2024');
const SALT_ROUNDS = 10;

// ============================================
// SCHEMAS
// ============================================

const RegisterSchema = z.object({
  username: z.string().min(3).max(64),
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
});

const LoginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

const ChangePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
});

const UpdateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  avatarUrl: z.string().url().optional(),
});

// ============================================
// HELPER FUNCTIONS
// ============================================

async function generateJWT(userId: number, clinicId?: number) {
  const token = await new SignJWT({
    userId,
    clinicId,
    iat: Math.floor(Date.now() / 1000),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .sign(JWT_SECRET);

  return token;
}

// ============================================
// ROUTER
// ============================================

export const authRouter = router({
  /**
   * Registrar novo usuário
   */
  register: publicProcedure
    .input(RegisterSchema)
    .mutation(async ({ input }) => {
      const { username, email, password, name } = input;

      // Verificar se usuário já existe
      const existingUser = await db
        .select()
        .from(users)
        .where(eq(users.username, username))
        .limit(1);

      if (existingUser.length > 0) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'Usuário já existe',
        });
      }

      // Hash da senha
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

      // Criar usuário
      const newUser = await db
        .insert(users)
        .values({
          username,
          email,
          passwordHash,
          name,
          role: 'user',
          status: 'ativo',
        })
        .returning();

      const user = newUser[0];

      // Gerar JWT
      const token = await generateJWT(user.id);

      return {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        token,
      };
    }),

  /**
   * Login
   */
  login: publicProcedure
    .input(LoginSchema)
    .mutation(async ({ input }) => {
      const { username, password } = input;

      // Buscar usuário
      const dbUser = await db
        .select()
        .from(users)
        .where(eq(users.username, username))
        .limit(1);

      if (dbUser.length === 0) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Usuário ou senha incorretos',
        });
      }

      const user = dbUser[0];

      // Verificar senha
      if (!user.passwordHash) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Usuário ou senha incorretos',
        });
      }

      const passwordMatch = await bcrypt.compare(password, user.passwordHash);

      if (!passwordMatch) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Usuário ou senha incorretos',
        });
      }

      // Atualizar lastSignedIn
      await db
        .update(users)
        .set({ lastSignedIn: new Date() })
        .where(eq(users.id, user.id));

      // Gerar JWT
      const token = await generateJWT(user.id);

      // Buscar clínicas do usuário
      const clinicsAccess = await db
        .select({
          clinicId: usuario_clinica_acesso.clinicaId,
          role: usuario_clinica_acesso.role,
          clinicName: clinicas.nome,
        })
        .from(usuario_clinica_acesso)
        .innerJoin(clinicas, eq(usuario_clinica_acesso.clinicaId, clinicas.id))
        .where(eq(usuario_clinica_acesso.usuarioId, user.id));

      return {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
          status: user.status,
        },
        token,
        clinics: clinicsAccess,
      };
    }),

  /**
   * Obter usuário atual
   */
  me: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;

    if (!user) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Não autenticado',
      });
    }

    // Buscar clínicas do usuário
    const clinicsAccess = await db
      .select({
        clinicId: usuario_clinica_acesso.clinicaId,
        role: usuario_clinica_acesso.role,
        clinicName: clinicas.nome,
      })
      .from(usuario_clinica_acesso)
      .innerJoin(clinicas, eq(usuario_clinica_acesso.clinicaId, clinicas.id))
      .where(eq(usuario_clinica_acesso.usuarioId, user.id));

    return {
      user,
      clinics: clinicsAccess,
    };
  }),

  /**
   * Logout (apenas no frontend, JWT é stateless)
   */
  logout: protectedProcedure.mutation(async () => {
    return { success: true };
  }),

  /**
   * Listar clínicas do usuário
   */
  getUserClinics: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;

    if (!user) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Não autenticado',
      });
    }

    const clinicsAccess = await db
      .select({
        clinicId: usuario_clinica_acesso.clinicaId,
        role: usuario_clinica_acesso.role,
        clinicName: clinicas.nome,
        clinicEmail: clinicas.email,
        clinicWhatsapp: clinicas.whatsapp,
      })
      .from(usuario_clinica_acesso)
      .innerJoin(clinicas, eq(usuario_clinica_acesso.clinicaId, clinicas.id))
      .where(eq(usuario_clinica_acesso.usuarioId, user.id));

    return clinicsAccess;
  }),

  /**
   * Alterar senha
   */
  changePassword: protectedProcedure
    .input(ChangePasswordSchema)
    .mutation(async ({ input, ctx }) => {
      const user = ctx.user;

      if (!user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Não autenticado',
        });
      }

      // Buscar usuário no banco
      const dbUser = await db
        .select()
        .from(users)
        .where(eq(users.id, user.id))
        .limit(1);

      if (dbUser.length === 0 || !dbUser[0].passwordHash) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Usuário não encontrado',
        });
      }

      // Verificar senha atual
      const passwordMatch = await bcrypt.compare(input.currentPassword, dbUser[0].passwordHash);

      if (!passwordMatch) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Senha atual incorreta',
        });
      }

      // Hash da nova senha
      const newPasswordHash = await bcrypt.hash(input.newPassword, SALT_ROUNDS);

      // Atualizar senha
      await db
        .update(users)
        .set({ passwordHash: newPasswordHash })
        .where(eq(users.id, user.id));

      return { success: true };
    }),

  /**
   * Atualizar perfil
   */
  updateProfile: protectedProcedure
    .input(UpdateProfileSchema)
    .mutation(async ({ input, ctx }) => {
      const user = ctx.user;

      if (!user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Não autenticado',
        });
      }

      const updates: any = {};

      if (input.name) updates.name = input.name;
      if (input.email) updates.email = input.email;
      if (input.avatarUrl) updates.avatarUrl = input.avatarUrl;

      updates.updatedAt = new Date();

      const updated = await db
        .update(users)
        .set(updates)
        .where(eq(users.id, user.id))
        .returning();

      return {
        success: true,
        user: {
          id: updated[0].id,
          username: updated[0].username,
          email: updated[0].email,
          name: updated[0].name,
          role: updated[0].role,
        },
      };
    }),

  /**
   * Listar usuários (admin only)
   */
  listUsers: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;

    if (user?.role !== 'admin') {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'Apenas administradores podem listar usuários',
      });
    }

    const allUsers = await db.select().from(users);

    return allUsers.map((u) => ({
      id: u.id,
      username: u.username,
      email: u.email,
      name: u.name,
      role: u.role,
      status: u.status,
      createdAt: u.createdAt,
    }));
  }),

  /**
   * Criar usuário (admin only)
   */
  createUser: protectedProcedure
    .input(RegisterSchema)
    .mutation(async ({ input, ctx }) => {
      const user = ctx.user;

      if (user?.role !== 'admin') {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Apenas administradores podem criar usuários',
        });
      }

      const { username, email, password, name } = input;

      // Verificar se usuário já existe
      const existingUser = await db
        .select()
        .from(users)
        .where(eq(users.username, username))
        .limit(1);

      if (existingUser.length > 0) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'Usuário já existe',
        });
      }

      // Hash da senha
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

      // Criar usuário
      const newUser = await db
        .insert(users)
        .values({
          username,
          email,
          passwordHash,
          name,
          role: 'user',
          status: 'ativo',
        })
        .returning();

      return {
        success: true,
        user: {
          id: newUser[0].id,
          username: newUser[0].username,
          email: newUser[0].email,
          name: newUser[0].name,
          role: newUser[0].role,
        },
      };
    }),

  /**
   * Deletar usuário (admin only)
   */
  deleteUser: protectedProcedure
    .input(z.object({ userId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const user = ctx.user;

      if (user?.role !== 'admin') {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Apenas administradores podem deletar usuários',
        });
      }

      if (input.userId === user.id) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: 'Você não pode deletar sua própria conta',
        });
      }

      await db.delete(users).where(eq(users.id, input.userId));

      return { success: true };
    }),
});
