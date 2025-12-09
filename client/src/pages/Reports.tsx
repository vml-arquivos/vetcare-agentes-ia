import React, { useState } from 'react';
import { BarChart3, Download, Calendar, DollarSign, Users, PawPrint, TrendingUp, FileText } from 'lucide-react';

export default function Reports() {
  const [dateRange, setDateRange] = useState('month');
  const [reportType, setReportType] = useState('appointments');

  // Mock data for charts
  const appointmentsData = [
    { month: 'Jan', count: 45 },
    { month: 'Fev', count: 52 },
    { month: 'Mar', count: 48 },
    { month: 'Abr', count: 61 },
    { month: 'Mai', count: 55 },
    { month: 'Jun', count: 67 },
    { month: 'Jul', count: 72 },
    { month: 'Ago', count: 68 },
    { month: 'Set', count: 75 },
    { month: 'Out', count: 82 },
    { month: 'Nov', count: 78 },
    { month: 'Dez', count: 85 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 12500 },
    { month: 'Fev', revenue: 15200 },
    { month: 'Mar', revenue: 14800 },
    { month: 'Abr', revenue: 18100 },
    { month: 'Mai', revenue: 16500 },
    { month: 'Jun', revenue: 19700 },
    { month: 'Jul', revenue: 21200 },
    { month: 'Ago', revenue: 20800 },
    { month: 'Set', revenue: 22500 },
    { month: 'Out', revenue: 24200 },
    { month: 'Nov', revenue: 23800 },
    { month: 'Dez', revenue: 26500 }
  ];

  const servicesData = [
    { name: 'Consulta', count: 320, percentage: 40 },
    { name: 'Vacina', count: 240, percentage: 30 },
    { name: 'Cirurgia', count: 120, percentage: 15 },
    { name: 'Banho e Tosa', count: 80, percentage: 10 },
    { name: 'Outros', count: 40, percentage: 5 }
  ];

  const topClients = [
    { name: 'João Silva', pets: 3, appointments: 24, revenue: 4800 },
    { name: 'Maria Santos', pets: 2, appointments: 18, revenue: 3600 },
    { name: 'Carlos Costa', pets: 4, appointments: 32, revenue: 6400 },
    { name: 'Ana Oliveira', pets: 1, appointments: 12, revenue: 2400 },
    { name: 'Pedro Ferreira', pets: 2, appointments: 15, revenue: 3000 }
  ];

  const handleExport = (format: 'pdf' | 'excel') => {
    alert(`Exportando relatório em formato ${format.toUpperCase()}...`);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-8 h-8 text-emerald-600" />
          Relatórios
        </h1>
        <p className="text-gray-600 mt-1">Análises e estatísticas do sistema</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Relatório
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="appointments">Agendamentos</option>
              <option value="revenue">Receita</option>
              <option value="services">Serviços</option>
              <option value="clients">Clientes</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Período
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="week">Última Semana</option>
              <option value="month">Último Mês</option>
              <option value="quarter">Último Trimestre</option>
              <option value="year">Último Ano</option>
              <option value="custom">Personalizado</option>
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button
              onClick={() => handleExport('pdf')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              PDF
            </button>
            <button
              onClick={() => handleExport('excel')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Excel
            </button>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold mb-1">850</div>
          <div className="text-sm opacity-90">Agendamentos (Ano)</div>
          <div className="text-xs mt-2 opacity-75">+12% vs ano anterior</div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg shadow p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold mb-1">R$ 245K</div>
          <div className="text-sm opacity-90">Receita (Ano)</div>
          <div className="text-xs mt-2 opacity-75">+18% vs ano anterior</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold mb-1">342</div>
          <div className="text-sm opacity-90">Clientes Ativos</div>
          <div className="text-xs mt-2 opacity-75">+8% vs ano anterior</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <PawPrint className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold mb-1">528</div>
          <div className="text-sm opacity-90">Pets Cadastrados</div>
          <div className="text-xs mt-2 opacity-75">+15% vs ano anterior</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Appointments Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Agendamentos por Mês
          </h2>
          <div className="space-y-2">
            {appointmentsData.map((item, index) => {
              const maxCount = Math.max(...appointmentsData.map(d => d.count));
              const percentage = (item.count / maxCount) * 100;
              return (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 text-sm text-gray-600">{item.month}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                    <div
                      className="bg-blue-500 h-6 rounded-full flex items-center justify-end pr-2"
                      style={{ width: `${percentage}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{item.count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Receita por Mês
          </h2>
          <div className="space-y-2">
            {revenueData.map((item, index) => {
              const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
              const percentage = (item.revenue / maxRevenue) * 100;
              return (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 text-sm text-gray-600">{item.month}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                    <div
                      className="bg-emerald-500 h-6 rounded-full flex items-center justify-end pr-2"
                      style={{ width: `${percentage}%` }}
                    >
                      <span className="text-xs text-white font-semibold">
                        R$ {(item.revenue / 1000).toFixed(1)}K
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Services and Top Clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Services Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            Distribuição de Serviços
          </h2>
          <div className="space-y-4">
            {servicesData.map((service, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{service.name}</span>
                  <span className="text-sm text-gray-600">{service.count} ({service.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${service.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Clients */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-600" />
            Top 5 Clientes
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase py-2">Cliente</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase py-2">Pets</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase py-2">Consultas</th>
                  <th className="text-right text-xs font-medium text-gray-500 uppercase py-2">Receita</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topClients.map((client, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-3 text-sm text-gray-900">{client.name}</td>
                    <td className="py-3 text-sm text-gray-600 text-center">{client.pets}</td>
                    <td className="py-3 text-sm text-gray-600 text-center">{client.appointments}</td>
                    <td className="py-3 text-sm font-semibold text-emerald-600 text-right">
                      R$ {client.revenue.toLocaleString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
