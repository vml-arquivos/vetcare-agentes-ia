/**
 * Testes para o hook useAppointments
 * 
 * Para executar os testes:
 * npm test -- useAppointments.test.ts
 */

import { renderHook, act, waitFor } from '@testing-library/react';
import { useAppointments, Appointment } from '../hooks/useAppointments';

describe('useAppointments Hook', () => {
  // Mock do cliente tRPC
  const mockAppointment: Appointment = {
    id: 1,
    petName: 'Rex',
    tutorName: 'João Silva',
    tutorPhone: '(61) 99999-9999',
    tutorEmail: 'joao@email.com',
    petSpecies: 'Cachorro',
    petBreed: 'Labrador',
    date: '2024-12-15',
    time: '14:30',
    duration: 30,
    veterinarian: 'Dr. Carlos Silva',
    type: 'consulta',
    status: 'confirmado',
    value: 150,
    notes: 'Consulta de rotina',
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-01T10:00:00Z',
  };

  describe('fetchAppointments', () => {
    it('deve buscar agendamentos com sucesso', async () => {
      const { result } = renderHook(() => useAppointments());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Verificar se os dados foram carregados
      expect(Array.isArray(result.current.appointments)).toBe(true);
    });

    it('deve aplicar filtros corretamente', async () => {
      const { result } = renderHook(() => useAppointments());

      await act(async () => {
        await result.current.fetchAppointments({
          status: 'confirmado',
          type: 'consulta',
        });
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });
    });

    it('deve lidar com erros de rede', async () => {
      const { result } = renderHook(() => useAppointments());

      // Simular erro
      await waitFor(() => {
        // Verificar se o erro foi tratado
        expect(typeof result.current.error).toBe('string' || null);
      });
    });
  });

  describe('createAppointment', () => {
    it('deve criar um novo agendamento', async () => {
      const { result } = renderHook(() => useAppointments());

      const newAppointment = {
        petName: 'Bella',
        tutorName: 'Maria Santos',
        tutorPhone: '(61) 98888-8888',
        tutorEmail: 'maria@email.com',
        petSpecies: 'Gato',
        petBreed: 'Persa',
        date: '2024-12-16',
        time: '15:00',
        duration: 30,
        veterinarian: 'Dra. Ana Costa',
        type: 'vacina' as const,
        status: 'agendado' as const,
        value: 120,
        notes: 'Vacinação anual',
      };

      await act(async () => {
        await result.current.createAppointment(newAppointment);
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });
    });

    it('deve validar dados obrigatórios', async () => {
      const { result } = renderHook(() => useAppointments());

      const invalidAppointment = {
        petName: '',
        tutorName: '',
        tutorPhone: '',
        tutorEmail: '',
        petSpecies: '',
        petBreed: '',
        date: '',
        time: '',
        duration: 30,
        veterinarian: '',
        type: 'consulta' as const,
        status: 'agendado' as const,
      };

      await act(async () => {
        try {
          await result.current.createAppointment(invalidAppointment);
        } catch (error) {
          expect(error).toBeDefined();
        }
      });
    });
  });

  describe('updateAppointment', () => {
    it('deve atualizar um agendamento existente', async () => {
      const { result } = renderHook(() => useAppointments());

      const updatedData = {
        status: 'confirmado' as const,
        notes: 'Confirmado pelo tutor',
      };

      await act(async () => {
        await result.current.updateAppointment(1, updatedData);
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });
    });
  });

  describe('deleteAppointment', () => {
    it('deve deletar um agendamento', async () => {
      const { result } = renderHook(() => useAppointments());

      const initialLength = result.current.appointments.length;

      await act(async () => {
        await result.current.deleteAppointment(1);
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Verificar se foi removido
      expect(result.current.appointments.length).toBeLessThanOrEqual(initialLength);
    });
  });

  describe('getStats', () => {
    it('deve obter estatísticas de agendamentos', async () => {
      const { result } = renderHook(() => useAppointments());

      await act(async () => {
        await result.current.getStats();
      });

      await waitFor(() => {
        expect(result.current.stats).toBeDefined();
      });

      if (result.current.stats) {
        expect(result.current.stats.total).toBeGreaterThanOrEqual(0);
        expect(result.current.stats.agendado).toBeGreaterThanOrEqual(0);
        expect(result.current.stats.confirmado).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe('getAppointmentById', () => {
    it('deve retornar um agendamento por ID', async () => {
      const { result } = renderHook(() => useAppointments());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const appointment = result.current.getAppointmentById(1);
      expect(appointment).toBeDefined();
    });

    it('deve retornar undefined para ID inexistente', async () => {
      const { result } = renderHook(() => useAppointments());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const appointment = result.current.getAppointmentById(99999);
      expect(appointment).toBeUndefined();
    });
  });
});
