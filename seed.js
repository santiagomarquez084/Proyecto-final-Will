const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Producto = require('./models/Producto');

dotenv.config();

const celulares = [
  {
    nombre: 'iPhone 14 Pro',
    marca: 'Apple',
    modelo: '14 Pro',
    precio: 4200000,
    categoria: 'Celulares',
    descripcion: 'Celular Apple con pantalla Super Retina y cámara profesional.',
    stock: 5
  },
  {
    nombre: 'Galaxy S23',
    marca: 'Samsung',
    modelo: 'S23',
    precio: 2400000,
    categoria: 'Celulares',
    descripcion: 'Celular Samsung con procesador potente y cámara avanzada.',
    stock: 8
  },
  {
    nombre: 'Xiaomi Redmi Note 12',
    marca: 'Xiaomi',
    modelo: 'Redmi Note 12',
    precio: 850000,
    categoria: 'Celulares',
    descripcion: 'Celular Xiaomi con gran batería y pantalla AMOLED.',
    stock: 12
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado para seed');

    await Producto.deleteMany({ nombre: '' });
    console.log('Datos inválidos eliminados');

    await Producto.insertMany(celulares);
    console.log('Celulares de ejemplo insertados');
  } catch (error) {
    console.error('Error en el seed:', error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seed();
