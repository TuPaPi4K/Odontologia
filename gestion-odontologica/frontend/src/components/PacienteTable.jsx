import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PacienteTable = () => {
    const [pacientes, setPacientes] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:4000/api/pacientes')
            .then(res => setPacientes(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Lista de Pacientes (Consulta)</h2>
            <table className="min-w-full bg-white border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">Cédula</th>
                        <th className="border px-4 py-2">Nombre</th>
                        <th className="border px-4 py-2">Apellido</th>
                        <th className="border px-4 py-2">Teléfono</th>
                    </tr>
                </thead>
                <tbody>
                    {pacientes.map(p => (
                        <tr key={p.id_paciente}>
                            <td className="border px-4 py-2">{p.cedula}</td>
                            <td className="border px-4 py-2">{p.nombre}</td>
                            <td className="border px-4 py-2">{p.apellido}</td>
                            <td className="border px-4 py-2">{p.telefono}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PacienteTable;