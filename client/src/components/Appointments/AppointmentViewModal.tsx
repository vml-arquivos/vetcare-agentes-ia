import React from 'react';
import { X, Phone, Mail, Calendar, Clock, User, DollarSign, FileText } from 'lucide-react';
import { Appointment } from '../../hooks/useAppointments';

interface AppointmentViewModalProps {
  isOpen: boolean;
  appointment?: Appointment;
  onClose: () => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: number) => void;
}

export const AppointmentViewModal: React.FC<AppointmentViewModalProps> = ({
  isOpen,
  appointment,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!isOpen || !appointment) return null;

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      agendado: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200' },
      confirmado: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200' },
      em_atendimento: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-200' },
      realizado: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
      cancelado: { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200' },
      faltou: { bg: 'bg-gray-50', text: 'text-gray-800', border: 'border-gray-200' },
    };
    return colors[status] || colors.agendado;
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

  const statusColor = getStatusColor(appointment.status);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{appointment.petName}</h2>
            <p className="text-sm text-gray-500 mt-1">ID: #{appointment.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className={`p-4 rounded-lg border ${statusColor.bg} ${statusColor.border}`}>
            <p className={`text-sm font-semibold ${statusColor.text}`}>
              Status: {appointment.status.replace('_', ' ').toUpperCase()}
            </p>
          </div>

          {/* Pet Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações do Pet</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Nome</p>
                <p className="font-semibold text-gray-900">{appointment.petName}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Espécie</p>
                <p className="font-semibold text-gray-900">{appointment.petSpecies}</p>
              </div>
              {appointment.petBreed && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Raça</p>
                  <p className="font-semibold text-gray-900">{appointment.petBreed}</p>
                </div>
              )}
            </div>
          </div>

          {/* Tutor Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações do Tutor</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <User className="text-emerald-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Nome</p>
                  <p className="font-semibold text-gray-900">{appointment.tutorName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Phone className="text-emerald-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Telefone</p>
                  <p className="font-semibold text-gray-900">{appointment.tutorPhone}</p>
                </div>
              </div>
              {appointment.tutorEmail && (
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Mail className="text-emerald-600" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">{appointment.tutorEmail}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Appointment Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Detalhes do Agendamento</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Calendar className="text-emerald-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Data</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(appointment.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Clock className="text-emerald-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Hora</p>
                  <p className="font-semibold text-gray-900">{appointment.time}</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Duração</p>
                <p className="font-semibold text-gray-900">{appointment.duration} minutos</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Veterinário</p>
                <p className="font-semibold text-gray-900">{appointment.veterinarian}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Tipo de Serviço</p>
                <p className={`font-semibold ${getTypeColor(appointment.type)}`}>
                  {appointment.type.replace('_', ' ').toUpperCase()}
                </p>
              </div>
              {appointment.value && (
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <DollarSign className="text-emerald-600" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Valor</p>
                    <p className="font-semibold text-gray-900">
                      R$ {appointment.value.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {appointment.notes && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText size={20} />
                Observações
              </h3>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-700 whitespace-pre-wrap">{appointment.notes}</p>
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="pt-4 border-t border-gray-200 text-xs text-gray-500 space-y-1">
            <p>Criado em: {new Date(appointment.createdAt).toLocaleString('pt-BR')}</p>
            <p>Atualizado em: {new Date(appointment.updatedAt).toLocaleString('pt-BR')}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Fechar
            </button>
            <button
              onClick={() => {
                onEdit(appointment);
                onClose();
              }}
              className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
            >
              Editar
            </button>
            <button
              onClick={() => {
                if (window.confirm('Tem certeza que deseja deletar este agendamento?')) {
                  onDelete(appointment.id);
                  onClose();
                }
              }}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              Deletar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
