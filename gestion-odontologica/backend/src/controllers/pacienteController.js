const Paciente = require('../models/pacienteModel');

const getPacientes = async (req, res) => {
    try {
        const pacientes = await Paciente.getAll();
        res.json(pacientes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createPaciente = async (req, res) => {
    try {
        const nuevo = await Paciente.create(req.body);
        res.status(201).json(nuevo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getPacientes, createPaciente };