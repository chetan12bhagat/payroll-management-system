import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Coffee, 
  Banknote, 
  FileText, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LifeBuoy,
  Plus
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="logo-container">
          <div className="logo-icon">P</div>
          <span className="logo-text">PayrollPro</span>
        </div>
        
        <button className="create-new-btn">
          <Plus size={16} />
          <span>Create New</span>
        </button>

        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/employees" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={20} />
            <span>Employees</span>
          </NavLink>
          <NavLink to="/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={20} />
            <span>Attendance</span>
          </NavLink>
          <NavLink to="/leaves" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Coffee size={20} />
            <span>Leaves</span>
          </NavLink>
          <NavLink to="/payroll" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Banknote size={20} />
            <span>Payroll</span>
          </NavLink>
          <NavLink to="/payslips" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <FileText size={20} />
            <span>Payslips</span>
          </NavLink>
          <NavLink to="/reports" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={20} />
            <span>Reports</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="support-links">
          <a href="#" className="nav-item">
            <HelpCircle size={20} />
            <span>Help</span>
          </a>
          <a href="#" className="nav-item">
            <LifeBuoy size={20} />
            <span>Support Center</span>
          </a>
        </div>
        
        <div className="workspace-info">
          <div className="workspace-avatar">R</div>
          <div className="workspace-details">
            <span className="workspace-name">Royal Workspace</span>
            <span className="workspace-email">admin@royal.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
