import React from 'react';
import { Search, Filter, X } from 'lucide-react';

interface AppointmentFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  typeFilter: string;
  onTypeChange: (value: string) => void;
  veterinarianFilter: string;
  onVeterinarianChange: (value: string) => void;
  dateFilter: string;
  onDateChange: (value: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const appointmentTypes = [
  { value: '', label: 'Todos os tipos' },
  { value: 'consulta', label: 'Consulta' },
  { value: 'vacina', label: 'Vacinação' },
  { value: 'retorno', label: 'Retorno' },
  { value: 'banho_tosa', label: 'Banho/Tosa' },
  { value: 'cirurgia', label: 'Cirurgia' },
  { value: 'emergencia', label: 'Emergência' },
  { value: 'exame', label: 'Exame' },
  { value: 'internacao', label: 'Internação' },
];

const appointmentStatuses = [
  { value: '', label: 'Todos os status' },
  { value: 'agendado', label: 'Agendado' },
  { value: 'confirmado', label: 'Confirmado' },
  { value: 'em_atendimento', label: 'Em Atendimento' },
  { value: 'realizado', label: 'Realizado' },
  { value: 'cancelado', label: 'Cancelado' },
  { value: 'faltou', label: 'Faltou' },
];

const veterinarians = [
  { value: '', label: 'Todos os veterinários' },
  { value: 'Dr. Carlos Silva', label: 'Dr. Carlos Silva' },
  { value: 'Dra. Ana Costa', label: 'Dra. Ana Costa' },
  { value: 'Dr. Roberto Lima', label: 'Dr. Roberto Lima' },
  { value: 'Dra. Juliana Martins', label: 'Dra. Juliana Martins' },
  { value: 'Dr. Felipe Santos', label: 'Dr. Felipe Santos' },
];

export const AppointmentFilters: React.FC<AppointmentFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  typeFilter,
  onTypeChange,
  veterinarianFilter,
  onVeterinarianChange,
  dateFilter,
  onDateChange,
  onReset,
  hasActiveFilters,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
      {/* Search Bar */}
      <div className="flex items-center gap-2">
        <Search className="text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar por pet, tutor ou telefone..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          >
            {appointmentStatuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
          <select
            value={typeFilter}
            onChange={(e) => onTypeChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          >
            {appointmentTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Veterinarian Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Veterinário</label>
          <select
            value={veterinarianFilter}
            onChange={(e) => onVeterinarianChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          >
            {veterinarians.map((vet) => (
              <option key={vet.value} value={vet.value}>
                {vet.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Data</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => onDateChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          />
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            onClick={onReset}
            disabled={!hasActiveFilters}
            className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <X size={18} />
            Limpar
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
          {searchTerm && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm">
              Busca: {searchTerm}
              <button
                onClick={() => onSearchChange('')}
                className="hover:text-emerald-900"
              >
                <X size={14} />
              </button>
            </span>
          )}
          {statusFilter && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              Status: {appointmentStatuses.find((s) => s.value === statusFilter)?.label}
              <button
                onClick={() => onStatusChange('')}
                className="hover:text-blue-900"
              >
                <X size={14} />
              </button>
            </span>
          )}
          {typeFilter && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
              Tipo: {appointmentTypes.find((t) => t.value === typeFilter)?.label}
              <button
                onClick={() => onTypeChange('')}
                className="hover:text-purple-900"
              >
                <X size={14} />
              </button>
            </span>
          )}
          {veterinarianFilter && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
              Vet: {veterinarianFilter}
              <button
                onClick={() => onVeterinarianChange('')}
                className="hover:text-orange-900"
              >
                <X size={14} />
              </button>
            </span>
          )}
          {dateFilter && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm">
              Data: {new Date(dateFilter).toLocaleDateString('pt-BR')}
              <button
                onClick={() => onDateChange('')}
                className="hover:text-pink-900"
              >
                <X size={14} />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
