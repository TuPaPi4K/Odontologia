const Odontologo = require('../models/odontologoModel');

const getOdontologos = async (req, res) => {
    try {
        const result = await Odontologo.getAll();
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

const createOdontologo = async (req, res) => {
    try {
        const nuevo = await Odontologo.create(req.body);
        res.status(201).json(nuevo);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getOdontologos, createOdontologo };