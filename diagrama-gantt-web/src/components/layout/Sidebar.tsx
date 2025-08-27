import React from 'react';
import { HomeIcon, GanttChartIcon } from '../ui/Icon';
import Tooltip from '../ui/Tooltip';

interface SidebarProps {
  isCollapsed: boolean;
}

const NavLink: React.FC<{ isCollapsed: boolean; icon: React.ReactNode; label: string; active?: boolean }> = ({ isCollapsed, icon, label, active }) => {
  const linkClasses = `
    flex items-center h-12 text-lg rounded-lg transition-colors duration-150
    ${isCollapsed ? 'justify-center' : 'px-4'}
    ${active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-panel-hover hover:text-white'}
  `;

  return (
    <Tooltip content={label}>
      <a href="#" className={linkClasses} aria-label={label}>
        <span className="text-2xl">{icon}</span>
        {!isCollapsed && <span className="ml-4 font-medium">{label}</span>}
      </a>
    </Tooltip>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed }) => {
  const widthClass = isCollapsed ? 'w-20' : 'w-80';

  return (
    <aside className={`bg-panel flex flex-col h-full transition-width duration-300 ease-in-out ${widthClass}`}>
      <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'px-4'} h-20 border-b border-muted`}>
        <GanttChartIcon className={`text-4xl text-accent transition-transform duration-300 ${isCollapsed ? '' : 'rotate-[-15deg]'}`} />
        {!isCollapsed && <h1 className="ml-2 text-h2 text-white">GanttPro</h1>}
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink icon={<HomeIcon />} label="Dashboard" isCollapsed={isCollapsed} />
        <NavLink icon={<GanttChartIcon />} label="Proyectos" isCollapsed={isCollapsed} active />
      </nav>
      <div className="p-4 border-t border-muted">
        {/* User profile or other footer content can go here */}
      </div>
    </aside>
  );
};

export default Sidebar;
