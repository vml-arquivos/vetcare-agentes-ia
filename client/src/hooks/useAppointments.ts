import { useState, useCallback, useEffect } from 'react';
import { getTrpcClientInstance } from '../utils/trpc';

export interface Appointment {
  id: number;
  petName: string;
  tutorName: string;
  tutorPhone: string;
  tutorEmail?: string;
  petSpecies: string;
  petBreed?: string;
  date: string;
  time: string;
  duration: number;
  veterinarian: string;
  type: 'consulta' | 'vacina' | 'retorno' | 'banho_tosa' | 'cirurgia' | 'emergencia' | 'exame' | 'internacao';
  status: 'agendado' | 'confirmado' | 'em_atendimento' | 'realizado' | 'cancelado' | 'faltou';
  value?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface UseAppointmentsReturn {
  appointments: Appointment[];
  isLoading: boolean;
  error: string | null;
  fetchAppointments: (filters?: AppointmentFilters) => Promise<void>;
  createAppointment: (data: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Appointment>;
  updateAppointment: (id: number, data: Partial<Appointment>) => Promise<Appointment>;
  deleteAppointment: (id: number) => Promise<void>;
  getAppointmentById: (id: number) => Appointment | undefined;
  getStats: () => Promise<AppointmentStats>;
  stats: AppointmentStats | null;
}

interface AppointmentFilters {
  search?: string;
  status?: string;
  type?: string;
  veterinarian?: string;
  date?: string;
  limit?: number;
  offset?: number;
}

interface AppointmentStats {
  total: number;
  agendado: number;
  confirmado: number;
  em_atendimento: number;
  realizado: number;
  cancelado: number;
  faltou: number;
}

/**
 * Hook para gerenciar agendamentos com integração tRPC real
 * Comunica com o backend via API tRPC e Supabase PostgreSQL
 */
export const useAppointments = (): UseAppointmentsReturn => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<AppointmentStats | null>(null);

  const trpc = getTrpcClientInstance();

  /**
   * Buscar agendamentos com filtros opcionais
   */
  const fetchAppointments = useCallback(
    async (filters?: AppointmentFilters) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await trpc.appointments.list.query({
          search: filters?.search || '',
          status: filters?.status || '',
          type: filters?.type || '',
          veterinarian: filters?.veterinarian || '',
          date: filters?.date || '',
          limit: filters?.limit || 50,
          offset: filters?.offset || 0,
        });

        setAppointments(response.data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar agendamentos';
        setError(errorMessage);
        console.error('Erro ao buscar agendamentos:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [trpc]
  );

  /**
   * Criar novo agendamento
   */
  const createAppointment = useCallback(
    async (data: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
      setError(null);

      try {
        const newAppointment = await trpc.appointments.create.mutate({
          petName: data.petName,
          tutorName: data.tutorName,
          tutorPhone: data.tutorPhone,
          tutorEmail: data.tutorEmail,
          petSpecies: data.petSpecies,
          petBreed: data.petBreed,
          date: data.date,
          time: data.time,
          duration: data.duration,
          veterinarian: data.veterinarian,
          type: data.type,
          status: data.status,
          value: data.value,
          notes: data.notes,
        });

        setAppointments((prev) => [...prev, newAppointment]);
        return newAppointment;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao criar agendamento';
        setError(errorMessage);
        console.error('Erro ao criar agendamento:', err);
        throw err;
      }
    },
    [trpc]
  );

  /**
   * Atualizar agendamento existente
   */
  const updateAppointment = useCallback(
    async (id: number, data: Partial<Appointment>) => {
      setError(null);

      try {
        const updatedAppointment = await trpc.appointments.update.mutate({
          id,
          data: {
            petName: data.petName,
            tutorName: data.tutorName,
            tutorPhone: data.tutorPhone,
            tutorEmail: data.tutorEmail,
            petSpecies: data.petSpecies,
            petBreed: data.petBreed,
            date: data.date,
            time: data.time,
            duration: data.duration,
            veterinarian: data.veterinarian,
            type: data.type,
            status: data.status,
            value: data.value,
            notes: data.notes,
          },
        });

        setAppointments((prev) =>
          prev.map((apt) => (apt.id === id ? updatedAppointment : apt))
        );

        return updatedAppointment;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar agendamento';
        setError(errorMessage);
        console.error('Erro ao atualizar agendamento:', err);
        throw err;
      }
    },
    [trpc]
  );

  /**
   * Deletar agendamento
   */
  const deleteAppointment = useCallback(
    async (id: number) => {
      setError(null);

      try {
        await trpc.appointments.delete.mutate({ id });
        setAppointments((prev) => prev.filter((apt) => apt.id !== id));
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao deletar agendamento';
        setError(errorMessage);
        console.error('Erro ao deletar agendamento:', err);
        throw err;
      }
    },
    [trpc]
  );

  /**
   * Obter agendamento por ID
   */
  const getAppointmentById = useCallback(
    (id: number) => {
      return appointments.find((apt) => apt.id === id);
    },
    [appointments]
  );

  /**
   * Obter estatísticas de agendamentos
   */
  const getStats = useCallback(async () => {
    setError(null);

    try {
      const statsData = await trpc.appointments.getStats.query();
      setStats(statsData);
      return statsData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao obter estatísticas';
      setError(errorMessage);
      console.error('Erro ao obter estatísticas:', err);
      throw err;
    }
  }, [trpc]);

  /**
   * Carregar agendamentos ao inicializar o hook
   */
  useEffect(() => {
    fetchAppointments();
    getStats();
  }, [fetchAppointments, getStats]);

  return {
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
  };
};
