import React from 'react';
import { Clock, MapPin, User, Phone, AlertCircle } from 'lucide-react';

interface AppointmentCardProps {
  id: number;
  petName: string;
  tutorName: string;
  tutorPhone: string;
  time: string;
  veterinarian: string;
  type: string;
  status: string;
  isDragging?: boolean;
  onClick?: () => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  id,
  petName,
  tutorName,
  tutorPhone,
  time,
  veterinarian,
  type,
  status,
  isDragging,
  onClick,
}) => {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      consulta: 'bg-blue-100 text-blue-800',
      vacina: 'bg-green-100 text-green-800',
      retorno: 'bg-purple-100 text-purple-800',
      banho_tosa: 'bg-pink-100 text-pink-800',
      cirurgia: 'bg-red-100 text-red-800',
      emergencia: 'bg-orange-100 text-orange-800',
      exame: 'bg-yellow-100 text-yellow-800',
      internacao: 'bg-indigo-100 text-indigo-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      agendado: 'border-l-4 border-blue-500',
      confirmado: 'border-l-4 border-green-500',
      em_atendimento: 'border-l-4 border-yellow-500',
      realizado: 'border-l-4 border-emerald-500',
      cancelado: 'border-l-4 border-red-500',
      faltou: 'border-l-4 border-gray-500',
    };
    return colors[status] || 'border-l-4 border-gray-300';
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-lg shadow-md p-4 cursor-move transition-all
        ${getStatusColor(status)}
        ${isDragging ? 'opacity-50 shadow-lg scale-105' : 'hover:shadow-lg hover:scale-102'}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-sm">{petName}</h3>
          <p className="text-xs text-gray-500">{type}</p>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded ${getTypeColor(type)}`}>
          {type.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      {/* Tutor Info */}
      <div className="space-y-2 mb-3 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-700">
          <User size={14} className="text-gray-400" />
          <span className="font-medium">{tutorName}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Phone size={14} className="text-gray-400" />
          <span>{tutorPhone}</span>
        </div>
      </div>

      {/* Time and Veterinarian */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-700">
          <Clock size={14} className="text-emerald-600" />
          <span className="font-medium">{time}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <MapPin size={14} className="text-gray-400" />
          <span>Dr(a). {veterinarian}</span>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="text-xs font-semibold text-gray-600 uppercase">
          {status.replace('_', ' ')}
        </span>
        {status === 'agendado' && (
          <AlertCircle size={14} className="text-blue-500" />
        )}
      </div>
    </div>
  );
};
