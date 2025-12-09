import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { StatWidget } from '../components/Dashboard/StatWidget';
import { AppointmentChart } from '../components/Dashboard/AppointmentChart';
import { RevenueChart } from '../components/Dashboard/RevenueChart';
import { KanbanBoard } from '../components/CRM/KanbanBoard';
import {
  Calendar,
  Users,
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

// Mock data - será substituído por dados reais da API
const mockAppointments = [
  {
    id: 1,
    petName: 'Rex',
    tutorName: 'João Silva',
    tutorPhone: '(61) 99999-9999',
    time: '14:30',
    veterinarian: 'Carlos Silva',
    type: 'consulta',
    status: 'agendado',
  },
  {
    id: 2,
    petName: 'Bella',
    tutorName: 'Maria Santos',
    tutorPhone: '(61) 98888-8888',
    time: '15:00',
    veterinarian: 'Ana Costa',
    type: 'vacina',
    status: 'confirmado',
  },
  {
    id: 3,
    petName: 'Max',
    tutorName: 'Carlos Costa',
    tutorPhone: '(61) 97777-7777',
    time: '16:30',
    veterinarian: 'Carlos Silva',
    type: 'retorno',
    status: 'em_atendimento',
  },
  {
    id: 4,
    petName: 'Mimi',
    tutorName: 'Ana Oliveira',
    tutorPhone: '(61) 96666-6666',
    time: '10:00',
    veterinarian: 'Ana Costa',
    type: 'banho_tosa',
    status: 'realizado',
  },
  {
    id: 5,
    petName: 'Thor',
    tutorName: 'Pedro Ferreira',
    tutorPhone: '(61) 95555-5555',
    time: '11:30',
    veterinarian: 'Roberto Lima',
    type: 'exame',
    status: 'confirmado',
  },
];

const mockChartData = [
  { name: 'Seg', agendamentos: 12, confirmados: 10, realizados: 8 },
  { name: 'Ter', agendamentos: 15, confirmados: 13, realizados: 11 },
  { name: 'Qua', agendamentos: 10, confirmados: 9, realizados: 7 },
  { name: 'Qui', agendamentos: 18, confirmados: 16, realizados: 14 },
  { name: 'Sex', agendamentos: 14, confirmados: 12, realizados: 10 },
  { name: 'Sab', agendamentos: 8, confirmados: 7, realizados: 6 },
];

const mockRevenueData = [
  { name: 'Consultas', value: 3500 },
  { name: 'Vacinação', value: 1200 },
  { name: 'Banho/Tosa', value: 2100 },
  { name: 'Cirurgias', value: 5000 },
  { name: 'Exames', value: 1800 },
];

export const Dashboard: React.FC = () => {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  // Calcular estatísticas
  const stats = {
    totalAppointments: appointments.length,
    confirmedAppointments: appointments.filter((a) => a.status === 'confirmado').length,
    todayAppointments: appointments.filter((a) => a.status === 'agendado').length,
    completedAppointments: appointments.filter((a) => a.status === 'realizado').length,
  };

  const handleStatusChange = (appointmentId: number, newStatus: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  };

  const handleCardClick = (appointment: any) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatWidget
            title="Total de Agendamentos"
            value={stats.totalAppointments}
            subtitle="Neste mês"
            icon={<Calendar size={24} />}
            color="emerald"
            trend={{ value: 12, isPositive: true }}
          />
          <StatWidget
            title="Confirmados"
            value={stats.confirmedAppointments}
            subtitle="Prontos para atender"
            icon={<CheckCircle size={24} />}
            color="blue"
            trend={{ value: 8, isPositive: true }}
          />
          <StatWidget
            title="Agendados Hoje"
            value={stats.todayAppointments}
            subtitle="Aguardando confirmação"
            icon={<Clock size={24} />}
            color="orange"
            trend={{ value: 5, isPositive: false }}
          />
          <StatWidget
            title="Realizados"
            value={stats.completedAppointments}
            subtitle="Consultas concluídas"
            icon={<TrendingUp size={24} />}
            color="purple"
            trend={{ value: 15, isPositive: true }}
          />
        </div>

        {/* Kanban Board */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <KanbanBoard
            appointments={appointments}
            onStatusChange={handleStatusChange}
            onCardClick={handleCardClick}
            onAddAppointment={() => {
              // Implementar modal de novo agendamento
              console.log('Adicionar novo agendamento');
            }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AppointmentChart
            data={mockChartData}
            title="Agendamentos da Semana"
            type="line"
          />
          <RevenueChart data={mockRevenueData} title="Receita por Serviço" />
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Próximos Agendamentos</h3>
          <div className="space-y-3">
            {appointments
              .filter((a) => a.status === 'confirmado' || a.status === 'agendado')
              .slice(0, 5)
              .map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => handleCardClick(apt)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold">
                      {apt.petName[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{apt.petName}</p>
                      <p className="text-sm text-gray-500">{apt.tutorName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{apt.time}</p>
                    <p className="text-sm text-gray-500">
                      Dr(a). {apt.veterinarian}
                    </p>
                  </div>
                  <div className="ml-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        apt.status === 'confirmado'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {apt.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h4 className="font-semibold text-yellow-900 mb-2">Atenção</h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• 3 agendamentos aguardando confirmação</li>
                <li>• 1 cliente com retorno vencido</li>
                <li>• 2 lembretes não enviados</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Detalhes */}
      {showModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {selectedAppointment.petName}
            </h2>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-gray-500">Tutor</p>
                <p className="font-semibold text-gray-900">
                  {selectedAppointment.tutorName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Telefone</p>
                <p className="font-semibold text-gray-900">
                  {selectedAppointment.tutorPhone}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Horário</p>
                <p className="font-semibold text-gray-900">
                  {selectedAppointment.time}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Veterinário</p>
                <p className="font-semibold text-gray-900">
                  Dr(a). {selectedAppointment.veterinarian}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tipo</p>
                <p className="font-semibold text-gray-900">
                  {selectedAppointment.type.replace('_', ' ').toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-semibold text-gray-900">
                  {selectedAppointment.status.replace('_', ' ').toUpperCase()}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Fechar
              </button>
              <button className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium">
                Editar
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
