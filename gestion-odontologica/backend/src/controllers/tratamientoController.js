const Tratamiento = require('../models/tratamientoModel');

const getTratamientos = async (req, res) => {
    try {
        const result = await Tratamiento.getAll();
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

const createTratamiento = async (req, res) => {
    try {
        const nuevo = await Tratamiento.create(req.body);
        res.status(201).json(nuevo);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getTratamientos, createTratamiento };