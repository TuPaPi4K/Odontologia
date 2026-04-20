const express = require('express');
const router = express.Router();
const { getPacientes, createPaciente } = require('../controllers/pacienteController');

router.get('/', getPacientes);
router.post('/', createPaciente);

module.exports = router;