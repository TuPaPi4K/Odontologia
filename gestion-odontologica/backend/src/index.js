const express = require('express');
const cors = require('cors');
const pacienteRoutes = require('./routes/pacienteRoutes');
const odontologoRoutes = require('./routes/odontologoRoutes');
const tratamientoRoutes = require('./routes/tratamientoRoutes');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/api/pacientes', pacienteRoutes);
app.use('/api/odontologos', odontologoRoutes);
app.use('/api/tratamientos', tratamientoRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});