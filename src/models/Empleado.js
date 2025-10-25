const { Schema, model } = require('mongoose');

const empleadoSchema = new Schema({
  nombre: { type: String, required: true },
  sueldo: { type: Number, required: false },
  departamento: { type: Schema.Types.ObjectId, ref: 'Departamento', required: false }
}, {
  timestamps: true,
  versionKey: false
});

module.exports = model('Empleado', empleadoSchema);
