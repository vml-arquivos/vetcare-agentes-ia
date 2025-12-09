/**
 * Tipos de erros da aplicação
 */
export enum ErrorType {
  NETWORK = 'NETWORK',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION = 'VALIDATION',
  SERVER = 'SERVER',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Classe customizada para erros da aplicação
 */
export class AppError extends Error {
  constructor(
    public type: ErrorType,
    public message: string,
    public statusCode?: number,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * Mapear erros tRPC para erros da aplicação
 */
export const handleTrpcError = (error: any): AppError => {
  console.error('tRPC Error:', error);

  // Erro de rede
  if (error.code === 'PARSE_ERROR' || error.code === 'FETCH_FAILED') {
    return new AppError(
      ErrorType.NETWORK,
      'Erro de conexão. Verifique sua internet e tente novamente.',
      0,
      error
    );
  }

  // Erro de autenticação
  if (error.code === 'UNAUTHORIZED' || error.statusCode === 401) {
    return new AppError(
      ErrorType.UNAUTHORIZED,
      'Sua sessão expirou. Por favor, faça login novamente.',
      401,
      error
    );
  }

  // Erro de permissão
  if (error.code === 'FORBIDDEN' || error.statusCode === 403) {
    return new AppError(
      ErrorType.FORBIDDEN,
      'Você não tem permissão para realizar esta ação.',
      403,
      error
    );
  }

  // Erro 404
  if (error.code === 'NOT_FOUND' || error.statusCode === 404) {
    return new AppError(
      ErrorType.NOT_FOUND,
      'Recurso não encontrado.',
      404,
      error
    );
  }

  // Erro de validação
  if (error.code === 'BAD_REQUEST' || error.statusCode === 400) {
    return new AppError(
      ErrorType.VALIDATION,
      error.message || 'Dados inválidos. Verifique os campos e tente novamente.',
      400,
      error
    );
  }

  // Erro do servidor
  if (error.statusCode && error.statusCode >= 500) {
    return new AppError(
      ErrorType.SERVER,
      'Erro no servidor. Tente novamente mais tarde.',
      error.statusCode,
      error
    );
  }

  // Erro desconhecido
  return new AppError(
    ErrorType.UNKNOWN,
    error.message || 'Ocorreu um erro desconhecido. Tente novamente.',
    error.statusCode,
    error
  );
};

/**
 * Mensagem amigável para o usuário baseada no tipo de erro
 */
export const getErrorMessage = (error: AppError | Error | string): string => {
  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof AppError) {
    return error.message;
  }

  return error.message || 'Ocorreu um erro desconhecido';
};

/**
 * Retry automático para requisições que falharam
 */
export const retryAsync = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      console.warn(`Tentativa ${i + 1} falhou. Retentando em ${delay}ms...`);

      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};

/**
 * Validar resposta de erro tRPC
 */
export const isTrpcError = (error: any): boolean => {
  return error && (error.code || error.statusCode || error.message);
};
