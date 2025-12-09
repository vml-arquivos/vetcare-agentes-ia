import { CreateExpressContextOptions } from '@trpc/server/adapters/express';
import { jwtVerify } from 'jose';
import { db } from './db';
import { users } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'seu_jwt_secret_super_seguro_aqui_2024');

export interface User {
  id: number;
  username: string;
  email?: string;
  name?: string;
  role: 'user' | 'admin' | 'veterinario' | 'atendente';
  status: 'ativo' | 'inativo' | 'suspenso';
}

export interface Context {
  user?: User;
  clinicId?: number;
  isAuthenticated: boolean;
}

/**
 * Creates context for an incoming request
 * @link https://trpc.io/docs/context
 */
export async function createContext(opts: CreateExpressContextOptions): Promise<Context> {
  const { req } = opts;

  // Extrair token do header Authorization
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  let user: User | undefined;
  let clinicId: number | undefined;

  if (token) {
    try {
      // Verificar e decodificar JWT
      const verified = await jwtVerify(token, JWT_SECRET);
      const payload = verified.payload as any;

      // Buscar usuário no banco
      const dbUser = await db
        .select()
        .from(users)
        .where(eq(users.id, payload.userId))
        .limit(1);

      if (dbUser.length > 0) {
        const u = dbUser[0];
        user = {
          id: u.id,
          username: u.username || '',
          email: u.email,
          name: u.name,
          role: u.role as any,
          status: u.status as any,
        };

        // Extrair clinicId do payload se existir
        clinicId = payload.clinicId;
      }
    } catch (error) {
      console.error('Erro ao verificar JWT:', error);
      // Token inválido, continuar sem autenticação
    }
  }

  // Tentar extrair clinicId do header customizado
  if (!clinicId && req.headers['x-clinic-id']) {
    clinicId = parseInt(req.headers['x-clinic-id'] as string);
  }

  return {
    user,
    clinicId,
    isAuthenticated: !!user,
  };
}
