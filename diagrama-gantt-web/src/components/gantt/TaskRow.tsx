import React from 'react';
import type { Task } from '../../types';
import { formatDateRange } from '../../lib/utils';

interface TaskRowProps {
  task: Task;
}

const TaskRow: React.FC<TaskRowProps> = ({ task }) => {
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-4 h-12 items-center hover:bg-panel-hover transition-colors duration-150">
      <div className="truncate text-white font-medium">{task.name}</div>
      <div className="text-sm">{formatDateRange(task.startDate, task.endDate).split('—')[0]}</div>
      <div className="text-sm">{formatDateRange(task.startDate, task.endDate).split('—')[1]}</div>
      <div>
        <div className="w-full bg-muted rounded-full h-2.5">
          <div 
            className="bg-accent h-2.5 rounded-full"
            style={{ width: `${task.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TaskRow;
