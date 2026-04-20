const pool = require('../config/db');

const Paciente = {
    getAll: async () => {
        const res = await pool.query('SELECT * FROM Paciente WHERE activo = true');
        return res.rows;
    },
    create: async (datos) => {
        const { cedula, nombre, apellido, fecha_nacimiento, telefono, alergias, patologias } = datos;
        const res = await pool.query(
            'INSERT INTO Paciente (cedula, nombre, apellido, fecha_nacimiento, telefono, alergias, patologias) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [cedula, nombre, apellido, fecha_nacimiento, telefono, alergias, patologias]
        );
        return res.rows[0];
    }
    // Aquí agregarías update y delete luego...
};

module.exports = Paciente;