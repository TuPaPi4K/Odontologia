const express = require('express');
const router = express.Router();
const { getOdontologos, createOdontologo } = require('../controllers/odontologoController');

router.get('/', getOdontologos);
router.post('/', createOdontologo);

module.exports = router;