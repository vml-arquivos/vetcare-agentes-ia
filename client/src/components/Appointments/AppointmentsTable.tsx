import React from 'react';
import { Edit2, Trash2, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Appointment } from '../../hooks/useAppointments';

interface AppointmentsTableProps {
  appointments: Appointment[];
  isLoading: boolean;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: number) => void;
  onView: (appointment: Appointment) => void;
}

export const AppointmentsTable: React.FC<AppointmentsTableProps> = ({
  appointments,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      agendado: 'bg-blue-100 text-blue-800',
      confirmado: 'bg-green-100 text-green-800',
      em_atendimento: 'bg-yellow-100 text-yellow-800',
      realizado: 'bg-emerald-100 text-emerald-800',
      cancelado: 'bg-red-100 text-red-800',
      faltou: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      consulta: 'text-blue-600',
      vacina: 'text-green-600',
      retorno: 'text-purple-600',
      banho_tosa: 'text-pink-600',
      cirurgia: 'text-red-600',
      emergencia: 'text-orange-600',
      exame: 'text-yellow-600',
      internacao: 'text-indigo-600',
    };
    return colors[type] || 'text-gray-600';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmado':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'em_atendimento':
        return <Clock size={16} className="text-yellow-600" />;
      case 'agendado':
        return <AlertCircle size={16} className="text-blue-600" />;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando agendamentos...</p>
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-2">Nenhum agendamento encontrado</p>
          <p className="text-gray-500 text-sm">Crie um novo agendamento para começar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Pet
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Tutor
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Data/Hora
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Veterinário
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Tipo
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Valor
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {appointments.map((appointment) => (
            <tr key={appointment.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold">
                    {appointment.petName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{appointment.petName}</p>
                    <p className="text-xs text-gray-500">{appointment.petSpecies}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div>
                  <p className="font-medium text-gray-900">{appointment.tutorName}</p>
                  <p className="text-xs text-gray-500">{appointment.tutorPhone}</p>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div>
                  <p className="font-medium text-gray-900">
                    {new Date(appointment.date).toLocaleDateString('pt-BR')}
                  </p>
                  <p className="text-xs text-gray-500">{appointment.time}</p>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="text-sm text-gray-900">{appointment.veterinarian}</p>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`text-sm font-semibold ${getTypeColor(appointment.type)}`}>
                  {appointment.type.replace('_', ' ').toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {getStatusIcon(appointment.status)}
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(appointment.status)}`}>
                    {appointment.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="font-semibold text-gray-900">
                  {appointment.value ? `R$ ${appointment.value.toFixed(2)}` : '-'}
                </p>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onView(appointment)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    title="Visualizar"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onEdit(appointment)}
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                    title="Editar"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Tem certeza que deseja deletar este agendamento?')) {
                        onDelete(appointment.id);
                      }
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    title="Deletar"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
