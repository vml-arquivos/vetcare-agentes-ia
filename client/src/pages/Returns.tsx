import React, { useState, useEffect } from 'react';
import { RotateCcw, Plus, Search, Calendar, User, PawPrint, Check, X, Clock } from 'lucide-react';

interface Return {
  id: number;
  petName: string;
  tutorName: string;
  tutorPhone: string;
  originalAppointmentDate: string;
  returnDate: string;
  returnTime: string;
  reason: string;
  veterinarian: string;
  status: 'agendado' | 'confirmado' | 'realizado' | 'cancelado';
  notes: string;
  createdAt: string;
}

export default function Returns() {
  const [returns, setReturns] = useState<Return[]>([]);
  const [filteredReturns, setFilteredReturns] = useState<Return[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Mock data
  useEffect(() => {
    const mockReturns: Return[] = [
      {
        id: 1,
        petName: 'Rex',
        tutorName: 'João Silva',
        tutorPhone: '(61) 99999-1111',
        originalAppointmentDate: '2024-11-15',
        returnDate: '2024-12-15',
        returnTime: '10:00',
        reason: 'Avaliação pós-cirurgia',
        veterinarian: 'Dr. Carlos',
        status: 'agendado',
        notes: 'Verificar cicatrização',
        createdAt: '2024-11-15'
      },
      {
        id: 2,
        petName: 'Bella',
        tutorName: 'Maria Santos',
        tutorPhone: '(61) 99999-2222',
        originalAppointmentDate: '2024-11-20',
        returnDate: '2024-12-10',
        returnTime: '14:00',
        reason: 'Reavaliação de tratamento',
        veterinarian: 'Dra. Ana',
        status: 'confirmado',
        notes: 'Trazer exames anteriores',
        createdAt: '2024-11-20'
      },
      {
        id: 3,
        petName: 'Max',
        tutorName: 'Carlos Costa',
        tutorPhone: '(61) 99999-3333',
        originalAppointmentDate: '2024-11-05',
        returnDate: '2024-12-05',
        returnTime: '16:00',
        reason: 'Controle de vacina',
        veterinarian: 'Dr. Carlos',
        status: 'realizado',
        notes: 'Vacina aplicada com sucesso',
        createdAt: '2024-11-05'
      },
      {
        id: 4,
        petName: 'Luna',
        tutorName: 'Ana Oliveira',
        tutorPhone: '(61) 99999-4444',
        originalAppointmentDate: '2024-11-25',
        returnDate: '2024-12-20',
        returnTime: '11:00',
        reason: 'Acompanhamento de tratamento',
        veterinarian: 'Dra. Ana',
        status: 'agendado',
        notes: 'Verificar evolução do quadro',
        createdAt: '2024-11-25'
      }
    ];
    setReturns(mockReturns);
    setFilteredReturns(mockReturns);
  }, []);

  // Filter returns
  useEffect(() => {
    let filtered = returns;

    if (searchTerm) {
      filtered = filtered.filter(ret =>
        ret.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ret.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ret.tutorPhone.includes(searchTerm)
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(ret => ret.status === statusFilter);
    }

    setFilteredReturns(filtered);
  }, [searchTerm, statusFilter, returns]);

  const handleCreate = () => {
    setIsCreateModalOpen(true);
  };

  const handleConfirm = async (id: number) => {
    if (confirm('Confirmar este retorno?')) {
      setReturns(returns.map(r =>
        r.id === id ? { ...r, status: 'confirmado' } : r
      ));
    }
  };

  const handleComplete = async (id: number) => {
    if (confirm('Marcar este retorno como realizado?')) {
      setReturns(returns.map(r =>
        r.id === id ? { ...r, status: 'realizado' } : r
      ));
    }
  };

  const handleCancel = async (id: number) => {
    if (confirm('Cancelar este retorno?')) {
      setReturns(returns.map(r =>
        r.id === id ? { ...r, status: 'cancelado' } : r
      ));
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      agendado: 'bg-blue-100 text-blue-800',
      confirmado: 'bg-green-100 text-green-800',
      realizado: 'bg-emerald-100 text-emerald-800',
      cancelado: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <RotateCcw className="w-8 h-8 text-emerald-600" />
          Retornos
        </h1>
        <p className="text-gray-600 mt-1">Gerenciamento de retornos e acompanhamentos</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Total de Retornos</div>
          <div className="text-2xl font-bold text-gray-900">{returns.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Agendados</div>
          <div className="text-2xl font-bold text-blue-600">{returns.filter(r => r.status === 'agendado').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Confirmados</div>
          <div className="text-2xl font-bold text-green-600">{returns.filter(r => r.status === 'confirmado').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Realizados</div>
          <div className="text-2xl font-bold text-emerald-600">{returns.filter(r => r.status === 'realizado').length}</div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por pet, tutor ou telefone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">Todos os Status</option>
            <option value="agendado">Agendado</option>
            <option value="confirmado">Confirmado</option>
            <option value="realizado">Realizado</option>
            <option value="cancelado">Cancelado</option>
          </select>
          <button
            onClick={handleCreate}
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Novo Retorno
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pet/Tutor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Consulta Original
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Retorno Agendado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Motivo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Veterinário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReturns.map((ret) => (
                <tr key={ret.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                        <PawPrint className="w-4 h-4 text-emerald-600" />
                        {ret.petName}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <User className="w-4 h-4 text-gray-400" />
                        {ret.tutorName}
                      </div>
                      <div className="text-sm text-gray-500">{ret.tutorPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      {new Date(ret.originalAppointmentDate).toLocaleDateString('pt-BR')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      {new Date(ret.returnDate).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {ret.returnTime}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{ret.reason}</div>
                    {ret.notes && (
                      <div className="text-sm text-gray-500 mt-1">{ret.notes}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {ret.veterinarian}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(ret.status)}`}>
                      {ret.status.charAt(0).toUpperCase() + ret.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      {ret.status === 'agendado' && (
                        <>
                          <button
                            onClick={() => handleConfirm(ret.id)}
                            className="text-green-600 hover:text-green-900 transition-colors"
                            title="Confirmar"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleCancel(ret.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Cancelar"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      {ret.status === 'confirmado' && (
                        <>
                          <button
                            onClick={() => handleComplete(ret.id)}
                            className="text-emerald-600 hover:text-emerald-900 transition-colors"
                            title="Marcar como Realizado"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleCancel(ret.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Cancelar"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReturns.length === 0 && (
          <div className="text-center py-12">
            <RotateCcw className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum retorno encontrado</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter ? 'Tente ajustar seus filtros' : 'Comece agendando um novo retorno'}
            </p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Novo Retorno</h2>
                <button
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pet *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Selecione...</option>
                      <option value="1">Rex (João Silva)</option>
                      <option value="2">Bella (Maria Santos)</option>
                      <option value="3">Max (Carlos Costa)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Veterinário *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Selecione...</option>
                      <option value="dr_carlos">Dr. Carlos</option>
                      <option value="dra_ana">Dra. Ana</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Data da Consulta Original
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Data do Retorno *
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora do Retorno *
                    </label>
                    <input
                      type="time"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Motivo do Retorno *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Avaliação pós-cirurgia"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Observações
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Informações adicionais sobre o retorno..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Agendar Retorno
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
