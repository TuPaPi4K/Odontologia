const express = require('express');
const router = express.Router();
const { getTratamientos, createTratamiento } = require('../controllers/tratamientoController');

router.get('/', getTratamientos);
router.post('/', createTratamiento);

module.exports = router;