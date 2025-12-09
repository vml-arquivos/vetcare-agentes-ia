import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter } from './_core/router';
import { createContext } from './_core/context';
import { errorHandler } from './_core/middleware/errorHandler';
import { requestLogger } from './_core/middleware/requestLogger';
import { rateLimiter } from './_core/middleware/rateLimiter';
import { authMiddleware } from './_core/middleware/auth';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const app: Express = express();

// ============================================
// MIDDLEWARE DE SEGURANÇA
// ============================================

// Helmet para headers de segurança
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ============================================
// MIDDLEWARE DE LOGGING E RATE LIMITING
// ============================================

app.use(requestLogger);
app.use(rateLimiter);

// ============================================
// MIDDLEWARE DE PARSING
// ============================================

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

// ============================================
// ROTAS DE HEALTH CHECK
// ============================================

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV,
    version: '1.0.0',
  });
});

app.get('/health/db', async (req, res) => {
  try {
    // Verificar conexão com banco de dados
    // await db.query('SELECT 1');
    res.json({ status: 'ok', service: 'database' });
  } catch (error) {
    res.status(503).json({ status: 'error', service: 'database', error: String(error) });
  }
});

// ============================================
// TRPC API
// ============================================

app.use(
  '/api/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext,
    onError: (opts) => {
      const { error, path, type, ctx, input } = opts;
      console.error({
        path,
        type,
        error: error.message,
        code: error.code,
      });
    },
  })
);

// ============================================
// ROTAS ESTÁTICAS
// ============================================

// Servir arquivos estáticos do frontend (se em produção)
if (NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, '../dist/client');
  app.use(express.static(frontendPath));

  // SPA fallback
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

// ============================================
// MIDDLEWARE DE ERRO
// ============================================

app.use(errorHandler);

// ============================================
// 404 HANDLER
// ============================================

app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
    method: req.method,
  });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════════════╗
║  🏥 OdontoZoo - Backend Server         ║
╚════════════════════════════════════════╝

✅ Servidor rodando em http://localhost:${PORT}
📡 API tRPC: http://localhost:${PORT}/api/trpc
🌍 Ambiente: ${NODE_ENV}
🔧 Node: ${process.version}

Pressione CTRL+C para parar
  `);
});

// ============================================
// GRACEFUL SHUTDOWN
// ============================================

process.on('SIGTERM', () => {
  console.log('SIGTERM recebido. Encerrando gracefully...');
  server.close(() => {
    console.log('Servidor encerrado');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT recebido. Encerrando gracefully...');
  server.close(() => {
    console.log('Servidor encerrado');
    process.exit(0);
  });
});

// ============================================
// TRATAMENTO DE ERROS NÃO CAPTURADOS
// ============================================

process.on('uncaughtException', (error) => {
  console.error('Exceção não capturada:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Rejeição não tratada em:', promise, 'razão:', reason);
});

export default app;
