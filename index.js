import express from 'express';
import { conn } from './src/config/database.js';
import './src/models/relaciones.js';
import { ModelUsuario, ModelCurso } from './src/models/relaciones.js';
import { PORT_SERVER } from './src/config/credentials.js';

const app = express();

app.use(express.json());


conn.authenticate()
.then(() => {
return conn.sync({ force: true });

})
.then(() => {
let usuarioTest;
return ModelUsuario.create({ nombre: 'Juan Perez', email: 'juan@test.com' })
.then((nuevoUsuario) => {
usuarioTest = nuevoUsuario;
return ModelCurso.create({ titulo: 'Node.js desde cero', descripcion: 'Curso backend' });
})
.then((nuevoCurso) => {
return usuarioTest.addCurso(nuevoCurso);
});
})
.then(() => {
app.listen(PORT_SERVER, () => {
console.log(`Servidor corriendo en http://localhost:${PORT_SERVER}`);
});
})
.catch((error) => {
console.error(error);
});