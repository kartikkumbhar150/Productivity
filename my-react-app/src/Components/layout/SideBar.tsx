import React from 'react';
import { LayoutDashboard, CheckSquare, Calendar, Settings, Star, BookOpen, BarChart3 } from 'lucide-react';

const SideBar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <LayoutDashboard size={20} />
        </div>
      </div>

      <nav className="sidebar-nav">
        <button className="nav-icon active" title="Dashboard">
          <LayoutDashboard size={20} />
        </button>
        <button className="nav-icon" title="Tasks">
          <CheckSquare size={20} />
        </button>
        <button className="nav-icon" title="Calendar">
          <Calendar size={20} />
        </button>
        <button className="nav-icon" title="Favorites">
          <Star size={20} />
        </button>
        <button className="nav-icon" title="Notes">
          <BookOpen size={20} />
        </button>
        <button className="nav-icon" title="Analytics">
          <BarChart3 size={20} />
        </button>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-icon" title="Settings">
          <Settings size={20} />
        </button>
      </div>
    </aside>
  );
};

export default SideBar;