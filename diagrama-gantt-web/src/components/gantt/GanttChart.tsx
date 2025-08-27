import React from 'react';
import TaskGrid from './TaskGrid';
import GanttTimeline from './GanttTimeline';
import { MOCK_TASKS } from '../../lib/mock-data';
import { Button } from '../ui/Button';
import { PlusIcon } from '../ui/Icon';

const GanttChart: React.FC = () => {
  const tasks = MOCK_TASKS;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0 mb-4">
        <h1 className="text-h1 text-white">Proyecto "Quantum Leap"</h1>
        {/* StatsPanel could go here */}
      </div>
      <div className="flex-1 grid grid-cols-[minmax(400px,_1fr)_2fr] gap-4 overflow-hidden">
        <div className="bg-panel rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-muted">
            <h2 className="text-h4 text-white">Lista de Tareas</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            <TaskGrid tasks={tasks} />
          </div>
        </div>
        <div className="bg-panel rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-muted">
            <h2 className="text-h4 text-white">Línea de Tiempo</h2>
          </div>
          <div className="flex-1 overflow-x-auto overflow-y-auto">
            <GanttTimeline tasks={tasks} />
          </div>
        </div>
      </div>
      <Button 
        size="lg"
        className="fixed bottom-8 right-8 rounded-full w-16 h-16 shadow-lg z-40">
        <PlusIcon className="w-8 h-8" />
        <span className="sr-only">Añadir Nueva Tarea</span>
      </Button>
    </div>
  );
};

export default GanttChart;
