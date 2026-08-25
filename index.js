import express from 'express';
import conn from './src/config/database.js';
import './src/models/relaciones.js';
import usuarioRoutes from './src/routes/UsuarioRoutes.js';

const app = express();
app.use(express.json());
app.use('/api/usuarios', usuarioRoutes);
const PORT = 3000;
conn.authenticate()
.then(() => {
return conn.sync();
})
.then(() => {
app.listen(PORT, () => {

console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
})
.catch((error) => {
console.error(error);
});