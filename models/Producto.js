const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true
    },
    marca: {
      type: String,
      required: [true, 'La marca es obligatoria'],
      trim: true
    },
    modelo: {
      type: String,
      required: [true, 'El modelo es obligatorio'],
      trim: true
    },
    precio: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo']
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      trim: true,
      default: 'Celulares'
    },
    descripcion: {
      type: String,
      trim: true
    },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio'],
      min: [0, 'El stock no puede ser negativo'],
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Producto', productoSchema);
