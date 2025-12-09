import React, { useState, useEffect } from 'react';
import { Bell, Plus, Search, Send, Check, X, Clock, User, PawPrint } from 'lucide-react';

interface Reminder {
  id: number;
  type: 'consulta' | 'vacina' | 'retorno' | 'medicamento';
  petName: string;
  tutorName: string;
  tutorPhone: string;
  message: string;
  scheduledDate: string;
  scheduledTime: string;
  status: 'pendente' | 'enviado' | 'cancelado';
  sentAt: string | null;
  channel: 'whatsapp' | 'email' | 'sms';
}

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [filteredReminders, setFilteredReminders] = useState<Reminder[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Mock data
  useEffect(() => {
    const mockReminders: Reminder[] = [
      {
        id: 1,
        type: 'vacina',
        petName: 'Rex',
        tutorName: 'João Silva',
        tutorPhone: '(61) 99999-1111',
        message: 'Olá! Este é um lembrete de que a vacina antirrábica do Rex está próxima do vencimento. Agende uma consulta!',
        scheduledDate: '2024-12-15',
        scheduledTime: '09:00',
        status: 'pendente',
        sentAt: null,
        channel: 'whatsapp'
      },
      {
        id: 2,
        type: 'retorno',
        petName: 'Bella',
        tutorName: 'Maria Santos',
        tutorPhone: '(61) 99999-2222',
        message: 'Lembrete: Retorno da Bella marcado para avaliação pós-cirurgia.',
        scheduledDate: '2024-12-10',
        scheduledTime: '14:00',
        status: 'enviado',
        sentAt: '2024-12-10T14:00:00',
        channel: 'whatsapp'
      },
      {
        id: 3,
        type: 'consulta',
        petName: 'Max',
        tutorName: 'Carlos Costa',
        tutorPhone: '(61) 99999-3333',
        message: 'Lembrete: Consulta do Max amanhã às 10h. Não esqueça de trazer a carteira de vacinação!',
        scheduledDate: '2024-12-08',
        scheduledTime: '10:00',
        status: 'enviado',
        sentAt: '2024-12-07T18:00:00',
        channel: 'whatsapp'
      },
      {
        id: 4,
        type: 'medicamento',
        petName: 'Luna',
        tutorName: 'Ana Oliveira',
        tutorPhone: '(61) 99999-4444',
        message: 'Lembrete: Hora de administrar o medicamento da Luna (Antibiótico - 2x ao dia)',
        scheduledDate: '2024-12-12',
        scheduledTime: '08:00',
        status: 'pendente',
        sentAt: null,
        channel: 'sms'
      }
    ];
    setReminders(mockReminders);
    setFilteredReminders(mockReminders);
  }, []);

  // Filter reminders
  useEffect(() => {
    let filtered = reminders;

    if (searchTerm) {
      filtered = filtered.filter(reminder =>
        reminder.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reminder.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reminder.tutorPhone.includes(searchTerm)
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(reminder => reminder.status === statusFilter);
    }

    if (typeFilter) {
      filtered = filtered.filter(reminder => reminder.type === typeFilter);
    }

    setFilteredReminders(filtered);
  }, [searchTerm, statusFilter, typeFilter, reminders]);

  const handleCreate = () => {
    setIsCreateModalOpen(true);
  };

  const handleSendNow = async (id: number) => {
    if (confirm('Deseja enviar este lembrete agora?')) {
      setReminders(reminders.map(r =>
        r.id === id
          ? { ...r, status: 'enviado', sentAt: new Date().toISOString() }
          : r
      ));
    }
  };

  const handleCancel = async (id: number) => {
    if (confirm('Deseja cancelar este lembrete?')) {
      setReminders(reminders.map(r =>
        r.id === id ? { ...r, status: 'cancelado' } : r
      ));
    }
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      consulta: 'Consulta',
      vacina: 'Vacina',
      retorno: 'Retorno',
      medicamento: 'Medicamento'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      consulta: 'bg-blue-100 text-blue-800',
      vacina: 'bg-green-100 text-green-800',
      retorno: 'bg-purple-100 text-purple-800',
      medicamento: 'bg-orange-100 text-orange-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pendente: 'bg-yellow-100 text-yellow-800',
      enviado: 'bg-green-100 text-green-800',
      cancelado: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp':
        return '📱';
      case 'email':
        return '📧';
      case 'sms':
        return '💬';
      default:
        return '📨';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Bell className="w-8 h-8 text-emerald-600" />
          Lembretes
        </h1>
        <p className="text-gray-600 mt-1">Gerenciamento de lembretes automáticos</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Total de Lembretes</div>
          <div className="text-2xl font-bold text-gray-900">{reminders.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Pendentes</div>
          <div className="text-2xl font-bold text-yellow-600">{reminders.filter(r => r.status === 'pendente').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Enviados</div>
          <div className="text-2xl font-bold text-green-600">{reminders.filter(r => r.status === 'enviado').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Cancelados</div>
          <div className="text-2xl font-bold text-red-600">{reminders.filter(r => r.status === 'cancelado').length}</div>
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
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">Todos os Tipos</option>
            <option value="consulta">Consulta</option>
            <option value="vacina">Vacina</option>
            <option value="retorno">Retorno</option>
            <option value="medicamento">Medicamento</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">Todos os Status</option>
            <option value="pendente">Pendente</option>
            <option value="enviado">Enviado</option>
            <option value="cancelado">Cancelado</option>
          </select>
          <button
            onClick={handleCreate}
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Novo Lembrete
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
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mensagem
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agendado Para
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Canal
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
              {filteredReminders.map((reminder) => (
                <tr key={reminder.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                        <PawPrint className="w-4 h-4 text-emerald-600" />
                        {reminder.petName}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <User className="w-4 h-4 text-gray-400" />
                        {reminder.tutorName}
                      </div>
                      <div className="text-sm text-gray-500">{reminder.tutorPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getTypeColor(reminder.type)}`}>
                      {getTypeLabel(reminder.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">
                      {reminder.message}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {new Date(reminder.scheduledDate).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="text-sm text-gray-500">{reminder.scheduledTime}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      <span className="text-xl">{getChannelIcon(reminder.channel)}</span>
                      <span className="capitalize">{reminder.channel}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(reminder.status)}`}>
                      {reminder.status.charAt(0).toUpperCase() + reminder.status.slice(1)}
                    </span>
                    {reminder.sentAt && (
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(reminder.sentAt).toLocaleString('pt-BR')}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      {reminder.status === 'pendente' && (
                        <>
                          <button
                            onClick={() => handleSendNow(reminder.id)}
                            className="text-green-600 hover:text-green-900 transition-colors"
                            title="Enviar Agora"
                          >
                            <Send className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleCancel(reminder.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Cancelar"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      {reminder.status === 'enviado' && (
                        <Check className="w-5 h-5 text-green-600" title="Enviado" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReminders.length === 0 && (
          <div className="text-center py-12">
            <Bell className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum lembrete encontrado</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter || typeFilter ? 'Tente ajustar seus filtros' : 'Comece criando um novo lembrete'}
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
                <h2 className="text-2xl font-bold text-gray-900">Novo Lembrete</h2>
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
                      Tipo de Lembrete *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Selecione...</option>
                      <option value="consulta">Consulta</option>
                      <option value="vacina">Vacina</option>
                      <option value="retorno">Retorno</option>
                      <option value="medicamento">Medicamento</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Canal de Envio *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Selecione...</option>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                    </select>
                  </div>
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
                      Data de Envio *
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora de Envio *
                    </label>
                    <input
                      type="time"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mensagem *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Digite a mensagem do lembrete..."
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
                    Criar Lembrete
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
