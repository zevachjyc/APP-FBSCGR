import React from 'react';
import { LayoutDashboard, FileText, Bot, Leaf, Users, ShieldCheck, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem = ({ icon, label, isActive, onClick }: NavItemProps) => (
  <button
    id={`nav-item-${label.toLowerCase().replace(/\s+/g, '-')}`}
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      isActive 
        ? "bg-slate-900 text-white shadow-lg" 
        : "text-slate-600 hover:bg-slate-100"
    )}
  >
    <span className={cn("transition-colors", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600")}>
      {icon}
    </span>
    <span className="font-medium text-sm">{label}</span>
    {isActive && <ChevronRight className="ml-auto w-4 h-4" />}
  </button>
);

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'docs', label: 'Proyecto Digital', icon: <FileText size={20} /> },
    { id: 'dashboard', label: 'BI Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'ai', label: 'Asistente IA', icon: <Bot size={20} /> },
    { id: 'zeropaper', label: 'Gestión Cero Papel', icon: <Leaf size={20} /> },
    { id: 'stakeholders', label: 'Stakeholders', icon: <Users size={20} /> },
    { id: 'governance', label: 'Gobernanza IA', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <div id="sidebar-container" className="w-64 h-full bg-white border-r border-slate-200 flex flex-col p-4 gap-2">
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold text-slate-900 leading-tight">FBS Digital</h1>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Inteligencia & Bienestar</p>
      </div>
      
      <div className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-100">
        <div className="bg-green-50 p-3 rounded-lg flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-full text-green-700">
            <Leaf size={16} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-green-800 uppercase">Impacto Ambiental</p>
            <p className="text-sm font-semibold text-green-900">-85% Papel</p>
          </div>
        </div>
      </div>
    </div>
  );
}
