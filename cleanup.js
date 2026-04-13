const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Producto = require('./models/Producto');

dotenv.config();

const cleanup = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado para limpieza');

    const result = await Producto.deleteMany({ nombre: 'Teclado mecánico' });
    console.log(`Registros eliminados: ${result.deletedCount}`);
  } catch (error) {
    console.error('Error en cleanup:', error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

cleanup();
