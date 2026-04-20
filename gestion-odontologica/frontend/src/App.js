import React from 'react';
import Sidebar from './components/Sidebar';
import Pacientes from './components/Pacientes';

function App() {
  return (
    <div className="flex bg-slate-100 h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Pacientes />
      </main>
    </div>
  );
}

export default App;