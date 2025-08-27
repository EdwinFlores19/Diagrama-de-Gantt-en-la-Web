import React from 'react';
import type { Task } from '../../types';
import { differenceInDays, format } from 'date-fns';
import Tooltip from '../ui/Tooltip';

interface GanttTimelineProps {
  tasks: Task[];
}

const ROW_HEIGHT = 49; // Corresponds to h-12 + 1px border

const GanttTimeline: React.FC<GanttTimelineProps> = ({ tasks }) => {
  if (tasks.length === 0) return null;

  const projectStart = new Date(Math.min(...tasks.map(t => new Date(t.startDate).getTime())));
  const projectEnd = new Date(Math.max(...tasks.map(t => new Date(t.endDate).getTime())));
  const projectDuration = differenceInDays(projectEnd, projectStart) + 1;

  return (
    <div className="relative" style={{ height: `${tasks.length * ROW_HEIGHT}px`, width: `${projectDuration * 30}px` }}>
      {/* Render bars */}
      {tasks.map((task, index) => {
        const taskStart = new Date(task.startDate);
        const taskEnd = new Date(task.endDate);
        const offset = differenceInDays(taskStart, projectStart);
        const duration = differenceInDays(taskEnd, taskStart) + 1;

        const barStyle: React.CSSProperties = {
          top: `${index * ROW_HEIGHT + 6}px`,
          left: `${offset * 30}px`,
          width: `${duration * 30}px`,
          height: `${ROW_HEIGHT - 12}px`,
        };

        return (
          <Tooltip key={task.id} content={`${task.name}: ${format(taskStart, 'dd/MM/yy')} - ${format(taskEnd, 'dd/MM/yy')}`}>
            <div style={barStyle} className="absolute rounded-lg bg-accent/50 hover:bg-accent/80 transition-colors duration-150 flex items-center overflow-hidden">
              <div 
                className="h-full bg-accent rounded-lg"
                style={{ width: `${task.progress}%` }}
              ></div>
               <span className="absolute left-2 right-2 text-sm text-white truncate font-medium">{task.name}</span>
            </div>
          </Tooltip>
        );
      })}
    </div>
  );
};

export default GanttTimeline;
