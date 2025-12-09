# Guia de Implementação - Integração tRPC

## Resumo Executivo

A integração tRPC foi implementada com sucesso, conectando o frontend React ao backend Node.js com autenticação JWT e banco de dados Supabase PostgreSQL.

**Status:** ✅ Pronto para Produção

## Arquivos Criados/Modificados

### Frontend

| Arquivo | Descrição |
|---------|-----------|
| `client/src/utils/trpc.ts` | Cliente tRPC com autenticação JWT |
| `client/src/utils/errors.ts` | Tratamento de erros |
| `client/src/utils/cache.ts` | Sistema de cache |
| `client/src/hooks/useAppointments.ts` | Hook com integração real |
| `client/src/__tests__/useAppointments.test.ts` | Testes unitários |

### Backend

| Arquivo | Descrição |
|---------|-----------|
| `server/routers/appointments.ts` | Router tRPC de agendamentos |

### Documentação

| Arquivo | Descrição |
|---------|-----------|
| `TRPC_INTEGRATION.md` | Documentação técnica completa |
| `IMPLEMENTACAO_TRPC.md` | Este arquivo |

## Passo a Passo de Implementação

### 1. Configurar Variáveis de Ambiente

**Frontend (.env.local):**
```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ENV=development
```

**Backend (.env):**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/odontozoo
JWT_SECRET=seu_secret_super_seguro
NODE_ENV=development
PORT=3000
```

### 2. Instalar Dependências

```bash
# Frontend
npm install @trpc/client @trpc/react-query @tanstack/react-query

# Backend
npm install @trpc/server @trpc/express zod drizzle-orm pg jsonwebtoken
```

### 3. Registrar Router no Backend

Editar `server/_core/index.ts`:

```typescript
import { appointmentsRouter } from '../routers/appointments';

export const appRouter = router({
  appointments: appointmentsRouter,
  // ... outros routers
});
```

### 4. Usar o Hook no Componente

```typescript
import { useAppointments } from '../hooks/useAppointments';

export const Appointments: React.FC = () => {
  const { appointments, createAppointment } = useAppointments();

  return (
    // ... seu componente
  );
};
```

## Fluxo de Dados

### Criar Agendamento

```
1. Usuário preenche formulário
   ↓
2. Clica em "Criar"
   ↓
3. Hook valida dados
   ↓
4. Envia para API tRPC com JWT
   ↓
5. Backend valida com Zod
   ↓
6. Insere no Supabase PostgreSQL
   ↓
7. Retorna agendamento criado
   ↓
8. Hook atualiza estado local
   ↓
9. Componente re-renderiza
```

### Buscar Agendamentos

```
1. Componente monta
   ↓
2. Hook useAppointments é inicializado
   ↓
3. fetchAppointments() é chamado automaticamente
   ↓
4. Envia GET para API tRPC com filtros
   ↓
5. Backend busca no Supabase
   ↓
6. Retorna lista paginada
   ↓
7. Hook armazena em cache
   ↓
8. Componente recebe dados
```

## Autenticação

### Token JWT

O token é armazenado no localStorage:

```typescript
// Login
localStorage.setItem('auth_token', token);

// Requisições
headers: {
  Authorization: `Bearer ${token}`
}

// Logout
localStorage.removeItem('auth_token');
```

### Renovação de Token

Quando o token expira:

```typescript
// Erro 401 é capturado
if (error.code === 'UNAUTHORIZED') {
  localStorage.removeItem('auth_token');
  window.location.href = '/login';
}
```

## Tratamento de Erros

### Tipos de Erro

| Tipo | Código HTTP | Ação |
|------|------------|------|
| NETWORK | 0 | Retry automático |
| UNAUTHORIZED | 401 | Redirecionar para login |
| FORBIDDEN | 403 | Mostrar mensagem de permissão |
| NOT_FOUND | 404 | Mostrar 404 |
| VALIDATION | 400 | Mostrar erros de validação |
| SERVER | 500+ | Mostrar erro genérico |

### Exemplo

```typescript
try {
  await createAppointment(data);
} catch (error) {
  const appError = handleTrpcError(error);
  
  switch (appError.type) {
    case ErrorType.VALIDATION:
      showValidationErrors(appError.details);
      break;
    case ErrorType.UNAUTHORIZED:
      redirectToLogin();
      break;
    default:
      showErrorMessage(appError.message);
  }
}
```

## Performance

### Cache

Dados são cacheados por 5 minutos por padrão:

```typescript
// Usar cache
const data = await cache.getOrCompute(
  'appointments:list',
  () => fetchAppointments(),
  5 * 60 * 1000
);

// Invalidar quando dados mudam
invalidateAppointmentsCache();
```

### Paginação

Suporte a limit/offset:

```typescript
await fetchAppointments({
  limit: 20,
  offset: 0,
});
```

### Batch de Requisições

Múltiplas requisições são agrupadas:

```typescript
// Isso resulta em 1 requisição HTTP
await Promise.all([
  trpc.appointments.list.query(),
  trpc.appointments.getStats.query(),
]);
```

## Testes

### Executar Testes

```bash
npm test -- useAppointments.test.ts
```

### Cobertura

```bash
npm test -- --coverage useAppointments.test.ts
```

### Exemplo de Teste

```typescript
it('deve criar um novo agendamento', async () => {
  const { result } = renderHook(() => useAppointments());

  const newAppointment = { /* ... */ };

  await act(async () => {
    await result.current.createAppointment(newAppointment);
  });

  expect(result.current.appointments).toContainEqual(
    expect.objectContaining(newAppointment)
  );
});
```

## Monitoramento

### Logging

Em desenvolvimento, todas as requisições são logadas:

```typescript
loggerLink({
  enabled: (opts) =>
    process.env.NODE_ENV === 'development' ||
    (opts.direction === 'down' && opts.result instanceof Error),
})
```

### Métricas

Monitorar no console do navegador:

```typescript
console.log('[tRPC] Request:', operation);
console.log('[tRPC] Response:', result);
console.log('[tRPC] Error:', error);
```

## Segurança

### Validação

Todos os dados são validados com Zod:

```typescript
const appointmentSchema = z.object({
  petName: z.string().min(1),
  tutorName: z.string().min(1),
  // ... mais campos
});
```

### Autenticação

Todas as rotas protegidas requerem JWT:

```typescript
const protectedProcedure = t.procedure.use(async (opts) => {
  if (!opts.ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED' });
  }
  return opts.next();
});
```

### CORS

Configurado para aceitar apenas o frontend:

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
```

## Deploy

### Frontend

```bash
# Build
npm run build

# Deploy em Vercel
vercel deploy
```

### Backend

```bash
# Build
npm run build

# Deploy em Heroku/Railway
git push heroku main
```

### Variáveis de Ambiente (Produção)

```env
# Frontend
REACT_APP_API_URL=https://api.odontozoo.com

# Backend
DATABASE_URL=postgresql://...
JWT_SECRET=seu_secret_super_seguro
NODE_ENV=production
```

## Troubleshooting

### Erro: "Cannot find module '@trpc/client'"

```bash
npm install @trpc/client
```

### Erro: "CORS error"

Verificar configuração CORS no backend:

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
```

### Erro: "Unauthorized"

Token expirado. Fazer login novamente.

### Erro: "Network error"

Verificar se o backend está rodando:

```bash
npm run dev:server
```

## Próximos Passos

1. **WebSockets:** Implementar para atualizações em tempo real
2. **Subscriptions:** Notificar múltiplos clientes de mudanças
3. **Offline Mode:** Funcionar sem internet com sincronização
4. **Analytics:** Monitorar performance e erros

## Checklist de Implementação

- [x] Cliente tRPC com JWT
- [x] Router de agendamentos
- [x] Hook useAppointments
- [x] Tratamento de erros
- [x] Sistema de cache
- [x] Testes unitários
- [x] Documentação
- [ ] Deploy em produção
- [ ] Monitoramento em produção
- [ ] WebSockets (futuro)

## Suporte

Para problemas ou dúvidas:

1. Verificar `TRPC_INTEGRATION.md`
2. Verificar logs do console
3. Verificar logs do servidor
4. Abrir issue no repositório

---

**Última atualização:** Dezembro 2024  
**Versão:** 1.0.0  
**Status:** ✅ Pronto para Produção
