import React from 'react';
import type { Task } from '../../types';
import TaskRow from './TaskRow';

interface TaskGridProps {
  tasks: Task[];
}

const TaskGridHeader: React.FC = () => (
  <div className="sticky top-0 grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-4 py-3 bg-muted z-10 font-bold text-white">
    <div>Nombre</div>
    <div>Inicio</div>
    <div>Fin</div>
    <div>Progreso</div>
  </div>
);

const TaskGrid: React.FC<TaskGridProps> = ({ tasks }) => {
  return (
    <div className="relative">
      <TaskGridHeader />
      <div className="divide-y divide-muted">
        {tasks.map(task => (
          <TaskRow key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TaskGrid;
