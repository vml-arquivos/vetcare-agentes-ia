# Integração tRPC - Documentação Completa

## Visão Geral

Este documento descreve como a integração tRPC foi implementada no OdontoZoo, conectando o frontend React com o backend Node.js e o banco de dados Supabase PostgreSQL.

## Arquitetura

```
Frontend (React)
    ↓
Cliente tRPC (com JWT)
    ↓
Backend Express + tRPC
    ↓
Supabase PostgreSQL
```

## Componentes Principais

### 1. Cliente tRPC (`client/src/utils/trpc.ts`)

Cria um cliente tRPC com suporte a autenticação JWT:

```typescript
import { getTrpcClientInstance } from '../utils/trpc';

const trpc = getTrpcClientInstance();
```

**Recursos:**
- ✅ Autenticação automática com JWT
- ✅ Tratamento de erros de autenticação
- ✅ Logging em desenvolvimento
- ✅ Batch de requisições para melhor performance

### 2. Hook useAppointments (`client/src/hooks/useAppointments.ts`)

Hook customizado para gerenciar agendamentos:

```typescript
const {
  appointments,
  isLoading,
  error,
  fetchAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getAppointmentById,
  getStats,
  stats,
} = useAppointments();
```

**Métodos:**
- `fetchAppointments(filters?)` - Buscar agendamentos com filtros
- `createAppointment(data)` - Criar novo agendamento
- `updateAppointment(id, data)` - Atualizar agendamento
- `deleteAppointment(id)` - Deletar agendamento
- `getAppointmentById(id)` - Obter agendamento por ID
- `getStats()` - Obter estatísticas

### 3. Router tRPC Backend (`server/routers/appointments.ts`)

Implementa os procedimentos tRPC no backend:

```typescript
router({
  list: protectedProcedure.input(...).query(...),
  getById: protectedProcedure.input(...).query(...),
  create: protectedProcedure.input(...).mutation(...),
  update: protectedProcedure.input(...).mutation(...),
  delete: protectedProcedure.input(...).mutation(...),
  getStats: protectedProcedure.query(...),
  getByDateRange: protectedProcedure.input(...).query(...),
})
```

## Fluxo de Requisição

### 1. Autenticação

Todas as requisições incluem o token JWT automaticamente:

```typescript
headers: () => {
  const token = getToken();
  return {
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}
```

### 2. Validação

Os dados são validados com Zod no backend:

```typescript
const appointmentSchema = z.object({
  petName: z.string().min(1, 'Nome do pet é obrigatório'),
  tutorName: z.string().min(1, 'Nome do tutor é obrigatório'),
  // ... mais campos
});
```

### 3. Processamento

O backend processa a requisição e comunica com o Supabase:

```typescript
const result = await db
  .insert(appointments)
  .values({...})
  .returning();
```

### 4. Resposta

O cliente recebe a resposta e atualiza o estado:

```typescript
const newAppointment = await trpc.appointments.create.mutate(data);
setAppointments((prev) => [...prev, newAppointment]);
```

## Tratamento de Erros

### Tipos de Erro

```typescript
enum ErrorType {
  NETWORK = 'NETWORK',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION = 'VALIDATION',
  SERVER = 'SERVER',
  UNKNOWN = 'UNKNOWN',
}
```

### Exemplo de Tratamento

```typescript
try {
  await createAppointment(data);
} catch (err) {
  const appError = handleTrpcError(err);
  console.error(`[${appError.type}] ${appError.message}`);
}
```

## Cache

Sistema de cache em memória com TTL:

```typescript
import { cache, generateCacheKey, invalidateAppointmentsCache } from '../utils/cache';

// Usar cache
const data = await cache.getOrCompute(
  'appointments:list',
  () => fetchAppointments(),
  5 * 60 * 1000 // 5 minutos
);

// Invalidar cache
invalidateAppointmentsCache();
```

## Exemplo de Uso Completo

```typescript
import { useAppointments } from '../hooks/useAppointments';

export const Appointments: React.FC = () => {
  const {
    appointments,
    isLoading,
    error,
    createAppointment,
    updateAppointment,
    deleteAppointment,
  } = useAppointments();

  const handleCreate = async (data) => {
    try {
      const newAppointment = await createAppointment(data);
      console.log('Agendamento criado:', newAppointment);
    } catch (err) {
      console.error('Erro ao criar:', err);
    }
  };

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      {appointments.map((apt) => (
        <div key={apt.id}>{apt.petName}</div>
      ))}
    </div>
  );
};
```

## Configuração de Ambiente

Criar arquivo `.env.local` no cliente:

```env
REACT_APP_API_URL=http://localhost:3000
```

## Testes

Executar testes:

```bash
npm test -- useAppointments.test.ts
```

## Boas Práticas

### 1. Sempre usar o hook

```typescript
// ✅ Correto
const { appointments } = useAppointments();

// ❌ Evitar
const appointments = await trpc.appointments.list.query();
```

### 2. Tratar erros

```typescript
// ✅ Correto
try {
  await createAppointment(data);
} catch (err) {
  setError(getErrorMessage(err));
}

// ❌ Evitar
await createAppointment(data); // Sem tratamento
```

### 3. Usar cache

```typescript
// ✅ Correto
const data = await cache.getOrCompute(key, fn, ttl);

// ❌ Evitar
const data = await fn(); // Sem cache
```

### 4. Validar dados

```typescript
// ✅ Correto
if (!data.petName) {
  setError('Nome do pet é obrigatório');
  return;
}

// ❌ Evitar
await createAppointment(data); // Sem validação
```

## Troubleshooting

### Erro: "Unauthorized"

**Causa:** Token JWT expirado ou inválido

**Solução:**
```typescript
// O cliente redireciona automaticamente para login
// Ou faça login novamente
```

### Erro: "CORS"

**Causa:** Configuração CORS incorreta

**Solução:**
```typescript
// Verificar server/_core/index.ts
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
```

### Erro: "Network Error"

**Causa:** Servidor não está rodando

**Solução:**
```bash
# Iniciar servidor
npm run dev:server

# Verificar se está rodando
curl http://localhost:3000/api/trpc/appointments.list
```

### Erro: "Validation Error"

**Causa:** Dados inválidos

**Solução:**
```typescript
// Verificar console para detalhes do erro
console.error(error.details);
```

## Performance

### Otimizações Implementadas

1. **Batch de Requisições:** Múltiplas requisições são agrupadas em uma única chamada HTTP
2. **Cache:** Dados são cacheados por 5 minutos por padrão
3. **Lazy Loading:** Dados são carregados sob demanda
4. **Paginação:** Suporte a limit/offset para grandes conjuntos de dados

### Monitoramento

```typescript
// Ativar logging em desenvolvimento
if (process.env.NODE_ENV === 'development') {
  console.log('[tRPC] Request:', operation);
  console.log('[tRPC] Response:', result);
}
```

## Próximos Passos

1. **Implementar WebSockets:** Para atualizações em tempo real
2. **Adicionar Subscriptions:** Para notificações de mudanças
3. **Implementar Offline Mode:** Para funcionar sem internet
4. **Adicionar Analytics:** Para monitorar performance

## Referências

- [tRPC Documentation](https://trpc.io/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Supabase](https://supabase.com/)
- [React Hooks](https://react.dev/reference/react/hooks)

## Suporte

Para problemas ou dúvidas, abra uma issue no repositório.
