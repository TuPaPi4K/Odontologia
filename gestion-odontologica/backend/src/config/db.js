const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres', // Tu usuario de Postgres
    host: 'localhost',
    database: 'tu_nombre_de_bd',
    password: 'tu_password',
    port: 5432,
});

module.exports = pool;