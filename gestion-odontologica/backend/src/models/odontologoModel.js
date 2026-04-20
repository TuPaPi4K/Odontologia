const pool = require('../config/db');

const Odontologo = {
    getAll: async () => {
        const res = await pool.query('SELECT * FROM Odontologo WHERE activo = true');
        return res.rows;
    },
    create: async (datos) => {
        const { cedula, nombre, apellido, especialidad, telefono, email, horario_atencion, num_registro } = datos;
        const res = await pool.query(
            'INSERT INTO Odontologo (cedula, nombre, apellido, especialidad, telefono, email, horario_atencion, num_registro) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
            [cedula, nombre, apellido, especialidad, telefono, email, horario_atencion, num_registro]
        );
        return res.rows[0];
    }
};

module.exports = Odontologo;