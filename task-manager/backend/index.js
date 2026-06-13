import 'dotenv/config';
import sequelize from './src/database/sequelize.js';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Conexión a SQLite establecida correctamente.');
    await sequelize.sync();
    console.log('Modelos sincronizados con la base de datos.');
  } catch (err) {
    console.error('Error al conectar con la base de datos:', err);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

start();
