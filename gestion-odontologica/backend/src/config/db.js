const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'odontologia_db;',
    password: 'enrique',
    port: 5432,
});

module.exports = pool;