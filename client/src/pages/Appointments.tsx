import React, { useState, useMemo, useCallback } from 'react';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { AppointmentsTable } from '../components/Appointments/AppointmentsTable';
import { AppointmentModal } from '../components/Appointments/AppointmentModal';
import { AppointmentViewModal } from '../components/Appointments/AppointmentViewModal';
import { AppointmentFilters } from '../components/Appointments/AppointmentFilters';
import { useAppointments, Appointment } from '../hooks/useAppointments';
import { invalidateAppointmentsCache } from '../utils/cache';
import { handleTrpcError, getErrorMessage } from '../utils/errors';
import { Plus, Download, Upload, AlertCircle, CheckCircle } from 'lucide-react';

export const Appointments: React.FC = () => {
  // Hook com integração real tRPC
  const {
    appointments,
    isLoading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    stats,
    getStats,
  } = useAppointments();

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>();

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [veterinarianFilter, setVeterinarianFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  // Local state para mensagens
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filtered appointments com base nos filtros
  const filteredAppointments = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesSearch =
        searchTerm === '' ||
        apt.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.tutorPhone.includes(searchTerm);

      const matchesStatus = statusFilter === '' || apt.status === statusFilter;
      const matchesType = typeFilter === '' || apt.type === typeFilter;
      const matchesVeterinarian =
        veterinarianFilter === '' || apt.veterinarian === veterinarianFilter;
      const matchesDate = dateFilter === '' || apt.date === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesVeterinarian &&
        matchesDate
      );
    });
  }, [appointments, searchTerm, statusFilter, typeFilter, veterinarianFilter, dateFilter]);

  const hasActiveFilters =
    searchTerm !== '' ||
    statusFilter !== '' ||
    typeFilter !== '' ||
    veterinarianFilter !== '' ||
    dateFilter !== '';

  // Limpar filtros
  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setStatusFilter('');
    setTypeFilter('');
    setVeterinarianFilter('');
    setDateFilter('');
  }, []);

  // Recarregar agendamentos com filtros
  const handleApplyFilters = useCallback(async () => {
    try {
      await fetchAppointments({
        search: searchTerm,
        status: statusFilter,
        type: typeFilter,
        veterinarian: veterinarianFilter,
        date: dateFilter,
      });
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    }
  }, [searchTerm, statusFilter, typeFilter, veterinarianFilter, dateFilter, fetchAppointments]);

  // Criar novo agendamento
  const handleCreateAppointment = useCallback(
    async (data: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
      setIsCreating(true);
      setErrorMessage('');

      try {
        const newAppointment = await createAppointment(data);
        setSuccessMessage(`Agendamento de ${newAppointment.petName} criado com sucesso!`);
        setShowCreateModal(false);

        // Invalidar cache para recarregar dados
        invalidateAppointmentsCache();

        // Limpar mensagem após 3 segundos
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        const appError = handleTrpcError(err);
        setErrorMessage(appError.message);
        console.error('Erro ao criar agendamento:', appError);
      } finally {
        setIsCreating(false);
      }
    },
    [createAppointment]
  );

  // Editar agendamento
  const handleEditAppointment = useCallback((appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowEditModal(true);
    setErrorMessage('');
  }, []);

  // Atualizar agendamento
  const handleUpdateAppointment = useCallback(
    async (data: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
      if (!selectedAppointment) return;

      setIsUpdating(true);
      setErrorMessage('');

      try {
        const updatedAppointment = await updateAppointment(selectedAppointment.id, data);
        setSuccessMessage(`Agendamento de ${updatedAppointment.petName} atualizado com sucesso!`);
        setShowEditModal(false);
        setSelectedAppointment(undefined);

        // Invalidar cache
        invalidateAppointmentsCache();

        // Limpar mensagem após 3 segundos
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        const appError = handleTrpcError(err);
        setErrorMessage(appError.message);
        console.error('Erro ao atualizar agendamento:', appError);
      } finally {
        setIsUpdating(false);
      }
    },
    [selectedAppointment, updateAppointment]
  );

  // Visualizar agendamento
  const handleViewAppointment = useCallback((appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowViewModal(true);
    setErrorMessage('');
  }, []);

  // Deletar agendamento
  const handleDeleteAppointment = useCallback(
    async (id: number) => {
      setIsDeleting(true);
      setErrorMessage('');

      try {
        await deleteAppointment(id);
        setSuccessMessage('Agendamento deletado com sucesso!');
        setShowViewModal(false);
        setSelectedAppointment(undefined);

        // Invalidar cache
        invalidateAppointmentsCache();

        // Limpar mensagem após 3 segundos
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        const appError = handleTrpcError(err);
        setErrorMessage(appError.message);
        console.error('Erro ao deletar agendamento:', appError);
      } finally {
        setIsDeleting(false);
      }
    },
    [deleteAppointment]
  );

  // Exportar agendamentos (placeholder)
  const handleExport = useCallback(async () => {
    try {
      const csv = [
        ['Pet', 'Tutor', 'Data', 'Hora', 'Veterinário', 'Tipo', 'Status', 'Valor'].join(','),
        ...filteredAppointments.map((apt) =>
          [
            apt.petName,
            apt.tutorName,
            apt.date,
            apt.time,
            apt.veterinarian,
            apt.type,
            apt.status,
            apt.value || '',
          ].join(',')
        ),
      ].join('\n');

      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `agendamentos_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();

      setSuccessMessage('Agendamentos exportados com sucesso!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setErrorMessage('Erro ao exportar agendamentos');
    }
  }, [filteredAppointments]);

  // Importar agendamentos (placeholder)
  const handleImport = useCallback(() => {
    alert('Funcionalidade de importação em desenvolvimento');
  }, []);

  return (
    <DashboardLayout title="Agendamentos">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Agendamentos</h1>
            <p className="text-gray-600 mt-1">
              Gerencie todos os agendamentos da clínica com integração em tempo real
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedAppointment(undefined);
              setShowCreateModal(true);
              setErrorMessage('');
            }}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-semibold disabled:opacity-50"
            disabled={isLoading}
          >
            <Plus size={20} />
            Novo Agendamento
          </button>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-green-800">{successMessage}</p>
          </div>
        )}

        {/* Error Message */}
        {(errorMessage || error) && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-800">{errorMessage || error}</p>
          </div>
        )}

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
              <p className="text-sm text-gray-600 mb-1">Total</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500 mt-2">Todos os agendamentos</p>
            </div>
            <div className="bg-white rounded-lg border border-blue-200 p-4 hover:shadow-md transition">
              <p className="text-sm text-blue-600 mb-1">Agendados</p>
              <p className="text-3xl font-bold text-blue-600">{stats.agendado}</p>
              <p className="text-xs text-gray-500 mt-2">Aguardando confirmação</p>
            </div>
            <div className="bg-white rounded-lg border border-green-200 p-4 hover:shadow-md transition">
              <p className="text-sm text-green-600 mb-1">Confirmados</p>
              <p className="text-3xl font-bold text-green-600">{stats.confirmado}</p>
              <p className="text-xs text-gray-500 mt-2">Prontos para atender</p>
            </div>
            <div className="bg-white rounded-lg border border-emerald-200 p-4 hover:shadow-md transition">
              <p className="text-sm text-emerald-600 mb-1">Realizados</p>
              <p className="text-3xl font-bold text-emerald-600">{stats.realizado}</p>
              <p className="text-xs text-gray-500 mt-2">Consultas concluídas</p>
            </div>
          </div>
        )}

        {/* Filters */}
        <AppointmentFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          veterinarianFilter={veterinarianFilter}
          onVeterinarianChange={setVeterinarianFilter}
          dateFilter={dateFilter}
          onDateChange={setDateFilter}
          onReset={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Agendamentos ({filteredAppointments.length})
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isLoading ? 'Carregando...' : `Total: ${appointments.length}`}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                disabled={isLoading || filteredAppointments.length === 0}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download size={18} />
                Exportar
              </button>
              <button
                onClick={handleImport}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Upload size={18} />
                Importar
              </button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Carregando agendamentos...</p>
              </div>
            </div>
          )}

          {/* Table or Empty State */}
          {!isLoading && (
            <>
              {filteredAppointments.length > 0 ? (
                <AppointmentsTable
                  appointments={filteredAppointments}
                  isLoading={false}
                  onEdit={handleEditAppointment}
                  onDelete={handleDeleteAppointment}
                  onView={handleViewAppointment}
                />
              ) : (
                <div className="flex items-center justify-center h-64 bg-gray-50">
                  <div className="text-center">
                    <p className="text-gray-600 text-lg mb-2">Nenhum agendamento encontrado</p>
                    <p className="text-gray-500 text-sm">
                      {hasActiveFilters
                        ? 'Tente ajustar os filtros'
                        : 'Crie um novo agendamento para começar'}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Pagination Info */}
        {!isLoading && (
          <div className="text-sm text-gray-600 text-center">
            Mostrando {filteredAppointments.length} de {appointments.length} agendamentos
            {hasActiveFilters && ' (com filtros aplicados)'}
          </div>
        )}

        {/* Loading Indicator for Mutations */}
        {(isCreating || isUpdating || isDeleting) && (
          <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>
              {isCreating && 'Criando agendamento...'}
              {isUpdating && 'Atualizando agendamento...'}
              {isDeleting && 'Deletando agendamento...'}
            </span>
          </div>
        )}
      </div>

      {/* Create Modal */}
      <AppointmentModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setErrorMessage('');
        }}
        onSave={handleCreateAppointment}
        error={errorMessage}
        isLoading={isCreating}
      />

      {/* Edit Modal */}
      <AppointmentModal
        isOpen={showEditModal}
        appointment={selectedAppointment}
        onClose={() => {
          setShowEditModal(false);
          setSelectedAppointment(undefined);
          setErrorMessage('');
        }}
        onSave={handleUpdateAppointment}
        error={errorMessage}
        isLoading={isUpdating}
      />

      {/* View Modal */}
      <AppointmentViewModal
        isOpen={showViewModal}
        appointment={selectedAppointment}
        onClose={() => {
          setShowViewModal(false);
          setSelectedAppointment(undefined);
          setErrorMessage('');
        }}
        onEdit={handleEditAppointment}
        onDelete={handleDeleteAppointment}
      />
    </DashboardLayout>
  );
};
