# Exemplo de Uso - useAppointments com tRPC Real

## Visão Geral

Este documento mostra como usar o hook `useAppointments` com integração real tRPC em componentes React.

## Exemplo 1: Componente Simples

### Listar Agendamentos

```typescript
import React from 'react';
import { useAppointments } from '../hooks/useAppointments';

export const AppointmentsList: React.FC = () => {
  const { appointments, isLoading, error } = useAppointments();

  if (isLoading) {
    return <div>Carregando agendamentos...</div>;
  }

  if (error) {
    return <div>Erro: {error}</div>;
  }

  return (
    <div>
      <h1>Agendamentos</h1>
      <ul>
        {appointments.map((apt) => (
          <li key={apt.id}>
            {apt.petName} - {apt.date} às {apt.time}
          </li>
        ))}
      </ul>
    </div>
  );
};
```

## Exemplo 2: Criar Agendamento

```typescript
import React, { useState } from 'react';
import { useAppointments } from '../hooks/useAppointments';

export const CreateAppointment: React.FC = () => {
  const { createAppointment, isLoading, error } = useAppointments();
  const [formData, setFormData] = useState({
    petName: '',
    tutorName: '',
    tutorPhone: '',
    petSpecies: '',
    date: '',
    time: '',
    duration: 30,
    veterinarian: '',
    type: 'consulta',
    status: 'agendado',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const newAppointment = await createAppointment(formData);
      console.log('Agendamento criado:', newAppointment);
      alert('Agendamento criado com sucesso!');
      
      // Limpar formulário
      setFormData({
        petName: '',
        tutorName: '',
        tutorPhone: '',
        petSpecies: '',
        date: '',
        time: '',
        duration: 30,
        veterinarian: '',
        type: 'consulta',
        status: 'agendado',
      });
    } catch (err) {
      console.error('Erro ao criar:', err);
      alert('Erro ao criar agendamento');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome do Pet"
        value={formData.petName}
        onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Nome do Tutor"
        value={formData.tutorName}
        onChange={(e) => setFormData({ ...formData, tutorName: e.target.value })}
        required
      />
      <input
        type="tel"
        placeholder="Telefone"
        value={formData.tutorPhone}
        onChange={(e) => setFormData({ ...formData, tutorPhone: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Espécie"
        value={formData.petSpecies}
        onChange={(e) => setFormData({ ...formData, petSpecies: e.target.value })}
        required
      />
      <input
        type="date"
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        required
      />
      <input
        type="time"
        value={formData.time}
        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Veterinário"
        value={formData.veterinarian}
        onChange={(e) => setFormData({ ...formData, veterinarian: e.target.value })}
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Criando...' : 'Criar Agendamento'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
};
```

## Exemplo 3: Atualizar Agendamento

```typescript
import React, { useState } from 'react';
import { useAppointments, Appointment } from '../hooks/useAppointments';

interface UpdateAppointmentProps {
  appointmentId: number;
}

export const UpdateAppointment: React.FC<UpdateAppointmentProps> = ({ appointmentId }) => {
  const { updateAppointment, getAppointmentById, isLoading, error } = useAppointments();
  const appointment = getAppointmentById(appointmentId);
  const [status, setStatus] = useState(appointment?.status || 'agendado');

  const handleUpdate = async () => {
    try {
      const updated = await updateAppointment(appointmentId, { status });
      console.log('Agendamento atualizado:', updated);
      alert('Agendamento atualizado com sucesso!');
    } catch (err) {
      console.error('Erro ao atualizar:', err);
      alert('Erro ao atualizar agendamento');
    }
  };

  if (!appointment) {
    return <div>Agendamento não encontrado</div>;
  }

  return (
    <div>
      <h2>Atualizar Agendamento</h2>
      <p>Pet: {appointment.petName}</p>
      <p>Data: {appointment.date} às {appointment.time}</p>
      
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="agendado">Agendado</option>
        <option value="confirmado">Confirmado</option>
        <option value="em_atendimento">Em Atendimento</option>
        <option value="realizado">Realizado</option>
        <option value="cancelado">Cancelado</option>
      </select>

      <button onClick={handleUpdate} disabled={isLoading}>
        {isLoading ? 'Atualizando...' : 'Atualizar'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};
```

## Exemplo 4: Deletar Agendamento

```typescript
import React from 'react';
import { useAppointments } from '../hooks/useAppointments';

interface DeleteAppointmentProps {
  appointmentId: number;
  petName: string;
}

export const DeleteAppointment: React.FC<DeleteAppointmentProps> = ({ appointmentId, petName }) => {
  const { deleteAppointment, isLoading, error } = useAppointments();

  const handleDelete = async () => {
    if (window.confirm(`Tem certeza que deseja deletar o agendamento de ${petName}?`)) {
      try {
        await deleteAppointment(appointmentId);
        console.log('Agendamento deletado');
        alert('Agendamento deletado com sucesso!');
      } catch (err) {
        console.error('Erro ao deletar:', err);
        alert('Erro ao deletar agendamento');
      }
    }
  };

  return (
    <button onClick={handleDelete} disabled={isLoading} style={{ color: 'red' }}>
      {isLoading ? 'Deletando...' : 'Deletar'}
    </button>
  );
};
```

## Exemplo 5: Filtrar Agendamentos

```typescript
import React, { useState } from 'react';
import { useAppointments } from '../hooks/useAppointments';

export const FilterAppointments: React.FC = () => {
  const { fetchAppointments, appointments, isLoading } = useAppointments();
  const [status, setStatus] = useState('');
  const [veterinarian, setVeterinarian] = useState('');

  const handleFilter = async () => {
    await fetchAppointments({
      status: status || undefined,
      veterinarian: veterinarian || undefined,
    });
  };

  return (
    <div>
      <h2>Filtrar Agendamentos</h2>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">Todos os Status</option>
        <option value="agendado">Agendado</option>
        <option value="confirmado">Confirmado</option>
        <option value="realizado">Realizado</option>
      </select>

      <input
        type="text"
        placeholder="Veterinário"
        value={veterinarian}
        onChange={(e) => setVeterinarian(e.target.value)}
      />

      <button onClick={handleFilter} disabled={isLoading}>
        Filtrar
      </button>

      <h3>Resultados: {appointments.length}</h3>
      <ul>
        {appointments.map((apt) => (
          <li key={apt.id}>
            {apt.petName} - {apt.status}
          </li>
        ))}
      </ul>
    </div>
  );
};
```

## Exemplo 6: Estatísticas

```typescript
import React, { useEffect } from 'react';
import { useAppointments } from '../hooks/useAppointments';

export const AppointmentStats: React.FC = () => {
  const { stats, getStats, isLoading } = useAppointments();

  useEffect(() => {
    getStats();
  }, [getStats]);

  if (isLoading) {
    return <div>Carregando estatísticas...</div>;
  }

  if (!stats) {
    return <div>Nenhuma estatística disponível</div>;
  }

  return (
    <div>
      <h2>Estatísticas de Agendamentos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        <div>
          <h3>Total</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.total}</p>
        </div>
        <div>
          <h3>Confirmados</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'green' }}>
            {stats.confirmado}
          </p>
        </div>
        <div>
          <h3>Realizados</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'blue' }}>
            {stats.realizado}
          </p>
        </div>
      </div>
    </div>
  );
};
```

## Exemplo 7: Componente Completo (Appointments.tsx)

Veja o arquivo `client/src/pages/Appointments.tsx` para um exemplo completo de implementação com:

- ✅ Listagem com integração real tRPC
- ✅ Criar, editar, visualizar e deletar
- ✅ Filtros e busca
- ✅ Tratamento de erros
- ✅ Mensagens de sucesso
- ✅ Loading states
- ✅ Exportar/Importar
- ✅ Estatísticas em tempo real

## Padrões Recomendados

### 1. Sempre Tratar Erros

```typescript
try {
  await createAppointment(data);
} catch (err) {
  const appError = handleTrpcError(err);
  setErrorMessage(appError.message);
}
```

### 2. Usar Loading States

```typescript
<button disabled={isLoading}>
  {isLoading ? 'Carregando...' : 'Enviar'}
</button>
```

### 3. Invalidar Cache Após Mutações

```typescript
import { invalidateAppointmentsCache } from '../utils/cache';

await createAppointment(data);
invalidateAppointmentsCache();
```

### 4. Usar useCallback para Otimização

```typescript
const handleCreate = useCallback(async (data) => {
  await createAppointment(data);
}, [createAppointment]);
```

### 5. Usar useMemo para Filtros

```typescript
const filtered = useMemo(() => {
  return appointments.filter(apt => apt.status === status);
}, [appointments, status]);
```

## Fluxo Completo de Dados

```
Usuário interage com componente
    ↓
Componente chama hook useAppointments
    ↓
Hook faz requisição tRPC com JWT
    ↓
Backend valida e processa
    ↓
Supabase executa query
    ↓
Resultado retorna ao hook
    ↓
Hook atualiza estado local
    ↓
Componente re-renderiza com novos dados
    ↓
Cache é atualizado para próximas requisições
```

## Troubleshooting

### Erro: "Cannot read property 'appointments' of undefined"

**Solução:** Verificar se o hook está sendo chamado dentro de um componente React:

```typescript
// ❌ Errado
const appointments = useAppointments().appointments;

// ✅ Correto
const { appointments } = useAppointments();
```

### Erro: "Unauthorized"

**Solução:** Token JWT expirado. Fazer login novamente.

### Dados não atualizam

**Solução:** Invalidar cache manualmente:

```typescript
import { invalidateAppointmentsCache } from '../utils/cache';
invalidateAppointmentsCache();
```

### Requisição muito lenta

**Solução:** Verificar filtros e paginação:

```typescript
await fetchAppointments({
  limit: 20,  // Limitar resultados
  offset: 0,  // Paginar
});
```

## Performance Tips

1. **Use useMemo** para filtros complexos
2. **Use useCallback** para handlers
3. **Use cache** para dados que não mudam frequentemente
4. **Pagine** grandes conjuntos de dados
5. **Lazy load** componentes pesados

## Próximos Passos

1. Implementar WebSockets para atualizações em tempo real
2. Adicionar Subscriptions para notificações
3. Implementar Offline Mode
4. Adicionar Analytics

---

**Última atualização:** Dezembro 2024  
**Versão:** 1.0.0
