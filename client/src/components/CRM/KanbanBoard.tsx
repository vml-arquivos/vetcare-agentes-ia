import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { AppointmentCard } from '../Appointments/AppointmentCard';
import { Plus, Filter } from 'lucide-react';

interface Appointment {
  id: number;
  petName: string;
  tutorName: string;
  tutorPhone: string;
  time: string;
  veterinarian: string;
  type: string;
  status: string;
}

interface KanbanBoardProps {
  appointments: Appointment[];
  onStatusChange?: (appointmentId: number, newStatus: string) => void;
  onAddAppointment?: () => void;
  onCardClick?: (appointment: Appointment) => void;
}

const COLUMNS = [
  { id: 'agendado', title: 'Novo Agendamento', color: 'bg-blue-50', icon: '📝' },
  { id: 'confirmado', title: 'Confirmado', color: 'bg-green-50', icon: '✅' },
  { id: 'em_atendimento', title: 'Em Atendimento', color: 'bg-yellow-50', icon: '⏳' },
  { id: 'realizado', title: 'Realizado', color: 'bg-emerald-50', icon: '✔️' },
  { id: 'cancelado', title: 'Cancelado', color: 'bg-red-50', icon: '❌' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  appointments,
  onStatusChange,
  onAddAppointment,
  onCardClick,
}) => {
  const [filter, setFilter] = useState('');

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const appointmentId = parseInt(draggableId);
    const newStatus = destination.droppableId;

    if (onStatusChange) {
      onStatusChange(appointmentId, newStatus);
    }
  };

  const getAppointmentsByStatus = (status: string) => {
    return appointments.filter(
      (apt) =>
        apt.status === status &&
        (filter === '' ||
          apt.petName.toLowerCase().includes(filter.toLowerCase()) ||
          apt.tutorName.toLowerCase().includes(filter.toLowerCase()))
    );
  };

  const getTotalByStatus = (status: string) => {
    return appointments.filter((apt) => apt.status === status).length;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">CRM Kanban</h2>
          <p className="text-sm text-gray-500 mt-1">Gerencie seus agendamentos visualmente</p>
        </div>
        <button
          onClick={onAddAppointment}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
        >
          <Plus size={20} />
          Novo Agendamento
        </button>
      </div>

      {/* Filter */}
      <div className="mb-6 flex items-center gap-2">
        <Filter size={20} className="text-gray-400" />
        <input
          type="text"
          placeholder="Filtrar por pet ou tutor..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Kanban Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4 flex-1">
          {COLUMNS.map((column) => {
            const columnAppointments = getAppointmentsByStatus(column.id);
            const total = getTotalByStatus(column.id);

            return (
              <div
                key={column.id}
                className={`flex-shrink-0 w-80 ${column.color} rounded-lg p-4 flex flex-col`}
              >
                {/* Column Header */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{column.icon}</span>
                    <h3 className="font-bold text-gray-900">{column.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {columnAppointments.length} de {total} agendamentos
                  </p>
                </div>

                {/* Cards Container */}
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex-1 space-y-3 overflow-y-auto ${
                        snapshot.isDraggingOver ? 'bg-white bg-opacity-50' : ''
                      }`}
                    >
                      {columnAppointments.map((appointment, index) => (
                        <Draggable
                          key={appointment.id}
                          draggableId={String(appointment.id)}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              <AppointmentCard
                                {...appointment}
                                isDragging={snapshot.isDragging}
                                onClick={() => onCardClick?.(appointment)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}

                      {columnAppointments.length === 0 && (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                          Nenhum agendamento
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};
