import React from 'react';
import { Users, Calendar, ClipboardList, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: <Users size={20} />, label: 'Pacientes', active: true },
    { icon: <Calendar size={20} />, label: 'Citas' },
    { icon: <ClipboardList size={20} />, label: 'Tratamientos' },
    { icon: <Settings size={20} />, label: 'Configuración' },
  ];

  return (
    <div className="h-screen w-64 bg-slate-800 text-white flex flex-col p-4 shadow-xl">
      <h1 className="text-2xl font-bold mb-8 text-blue-400 border-b border-slate-700 pb-4">IPSTAUCLA</h1>
      <nav className="flex-1">
        {menuItems.map((item, index) => (
          <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer mb-2 transition-colors ${item.active ? 'bg-blue-600' : 'hover:bg-slate-700'}`}>
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </div>
        ))}
      </nav>
      <button className="flex items-center space-x-3 p-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors mt-auto">
        <LogOut size={20} />
        <span>Cerrar Sesión</span>
      </button>
    </div>
  );
};

export default Sidebar;