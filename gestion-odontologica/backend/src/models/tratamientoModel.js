const pool = require('../config/db');

const Tratamiento = {
    getAll: async () => {
        const res = await pool.query('SELECT * FROM Tratamiento WHERE activo = true');
        return res.rows;
    },
    create: async (datos) => {
        const { codigo, nombre, descripcion, precio } = datos;
        const res = await pool.query(
            'INSERT INTO Tratamiento (codigo, nombre, descripcion, precio) VALUES ($1, $2, $3, $4) RETURNING *',
            [codigo, nombre, descripcion, precio]
        );
        return res.rows[0];
    }
};

module.exports = Tratamiento;