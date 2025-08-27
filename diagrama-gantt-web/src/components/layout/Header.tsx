import React from 'react';
import { Button } from '../ui/Button';
import { ChevronLeftIcon, MenuIcon, SearchIcon } from '../ui/Icon';

interface HeaderProps {
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ isSidebarCollapsed, toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between h-20 px-6 bg-panel border-b border-muted flex-shrink-0">
      <div className="flex items-center">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Toggle Sidebar">
          {isSidebarCollapsed ? <MenuIcon className="h-6 w-6" /> : <ChevronLeftIcon className="h-6 w-6" />}
        </Button>
        <div className="relative ml-6">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input 
            type="search" 
            placeholder="Buscar tareas o proyectos..." 
            className="w-96 pl-10 pr-4 py-2 rounded-lg bg-muted border border-transparent focus:bg-panel focus:border-accent focus-ring"
          />
        </div>
      </div>
      <div className="flex items-center">
        {/* Placeholder for user menu */}
        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center font-bold text-accent-foreground">
          EJ
        </div>
      </div>
    </header>
  );
};

export default Header;
