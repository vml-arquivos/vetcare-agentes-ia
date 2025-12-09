import { createTRPCProxyClient, httpBatchLink, loggerLink } from '@trpc/client';
import type { AppRouter } from '../../../server/_core/router';

/**
 * Cria um cliente tRPC com suporte a autenticação JWT
 * O token é automaticamente incluído em todas as requisições
 */
export const getTrpcClient = () => {
  const getToken = () => {
    return localStorage.getItem('auth_token');
  };

  return createTRPCProxyClient<AppRouter>({
    links: [
      loggerLink({
        enabled: (opts) =>
          process.env.NODE_ENV === 'development' ||
          (opts.direction === 'down' && opts.result instanceof Error),
      }),
      httpBatchLink({
        url: `${process.env.REACT_APP_API_URL || 'http://localhost:3000'}/api/trpc`,
        // Incluir token JWT em todas as requisições
        headers: () => {
          const token = getToken();
          return {
            ...(token && { Authorization: `Bearer ${token}` }),
          };
        },
        // Tratamento de erros de autenticação
        async onError(opts) {
          const { error, operation } = opts;

          if (error.code === 'UNAUTHORIZED') {
            // Token expirado ou inválido
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            window.location.href = '/login';
          }

          console.error(`[tRPC] ${operation.type} ${operation.path}:`, error);
        },
      }),
    ],
  });
};

// Instância global do cliente tRPC
let trpcClient: ReturnType<typeof getTrpcClient> | null = null;

export const getTrpcClientInstance = () => {
  if (!trpcClient) {
    trpcClient = getTrpcClient();
  }
  return trpcClient;
};
