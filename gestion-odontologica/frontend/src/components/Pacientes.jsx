import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Search, UserPlus } from 'lucide-react';

const Pacientes = () => {
  const [pacientes, setPacientes] = useState([]);
  const [nuevoPaciente, setNuevoPaciente] = useState({
    cedula: '', nombre: '', apellido: '', telefono: '', alergias: '', patologias: ''
  });

  // Consultar pacientes al cargar la pantalla
  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/pacientes');
      setPacientes(res.data);
    } catch (err) { console.error("Error al traer pacientes", err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/pacientes', nuevoPaciente);
      alert("Paciente registrado con éxito");
      setNuevoPaciente({ cedula: '', nombre: '', apellido: '', telefono: '', alergias: '', patologias: '' });
      fetchPacientes(); // Refrescar lista
    } catch (err) { alert("Error al registrar"); }
  };

  return (
    <div className="p-8 w-full bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Gestión de Pacientes</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition shadow-md">
          <UserPlus size={20} />
          <span>Nuevo Registro</span>
        </button>
      </div>

      {/* Formulario de Inclusión (Requisito: Incluir) */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 grid grid-cols-3 gap-4">
        <input className="border p-2 rounded" placeholder="Cédula" value={nuevoPaciente.cedula} onChange={e => setNuevoPaciente({...nuevoPaciente, cedula: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Nombre" value={nuevoPaciente.nombre} onChange={e => setNuevoPaciente({...nuevoPaciente, nombre: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Apellido" value={nuevoPaciente.apellido} onChange={e => setNuevoPaciente({...nuevoPaciente, apellido: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Teléfono" value={nuevoPaciente.telefono} onChange={e => setNuevoPaciente({...nuevoPaciente, telefono: e.target.value})} />
        <input className="border p-2 rounded col-span-2" placeholder="Alergias (Medicamentos, etc.)" value={nuevoPaciente.alergias} onChange={e => setNuevoPaciente({...nuevoPaciente, alergias: e.target.value})} />
        <textarea className="border p-2 rounded col-span-3" placeholder="Patologías preexistentes" value={nuevoPaciente.patologias} onChange={e => setNuevoPaciente({...nuevoPaciente, patologias: e.target.value})} />
        <button type="submit" className="bg-green-600 text-white p-2 rounded font-bold hover:bg-green-700 col-span-3 transition">Guardar Paciente</button>
      </form>

      {/* Tabla de Consulta (Requisito: Consultar) */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600 font-semibold text-sm uppercase">
            <tr>
              <th className="p-4">Cédula</th>
              <th className="p-4">Paciente</th>
              <th className="p-4">Teléfono</th>
              <th className="p-4">Alergias</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {pacientes.map(p => (
              <tr key={p.id_paciente} className="hover:bg-slate-50 transition">
                <td className="p-4 font-medium">{p.cedula}</td>
                <td className="p-4">{p.nombre} {p.apellido}</td>
                <td className="p-4 text-slate-500">{p.telefono}</td>
                <td className="p-4"><span className="text-red-500 text-sm font-semibold">{p.alergias}</span></td>
                <td className="p-4 flex space-x-2">
                  <button className="text-blue-600 hover:underline">Editar</button>
                  <button className="text-red-600 hover:underline">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pacientes;