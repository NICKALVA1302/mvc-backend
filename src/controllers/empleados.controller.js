const empleadoCtrl = {};
const Empleado = require('../models/Empleado');
const Departamento = require('../models/Departamento');

// GET / - list empleados (populates departamento)
empleadoCtrl.getEmpleados = async (req, res) => {
  try {
    const empleados = await Empleado.find().populate('departamento');
    res.json(empleados);
  } catch (err) {
    console.error('Error fetching empleados:', err);
    res.status(500).json({ error: 'Error fetching empleados' });
  }
}

// POST / - create empleado
empleadoCtrl.createEmpleado = async (req, res) => {
  try {
    const empleado = new Empleado({
      nombre: req.body.nombre,
      sueldo: req.body.sueldo,
      departamento: req.body.departamento // expect ObjectId string
    });
    await empleado.save();
    // populate before returning
    await empleado.populate('departamento');
    res.json(empleado);
  } catch (err) {
    console.error('Error creating empleado:', err);
    res.status(500).json({ error: 'Error creating empleado' });
  }
}

// GET /:id - single empleado (populates departamento)
empleadoCtrl.getEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findById(req.params.id).populate('departamento');
    if (!empleado) return res.status(404).json({ error: 'Empleado not found' });
    res.json(empleado);
  } catch (err) {
    console.error('Error fetching empleado:', err);
    res.status(500).json({ error: 'Error fetching empleado' });
  }
}

// PUT /:id - update empleado
empleadoCtrl.editEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    const update = {
      nombre: req.body.nombre,
      sueldo: req.body.sueldo,
      departamento: req.body.departamento
    };
    const empleado = await Empleado.findByIdAndUpdate(id, { $set: update }, { new: true }).populate('departamento');
    if (!empleado) return res.status(404).json({ error: 'Empleado not found' });
    res.json(empleado);
  } catch (err) {
    console.error('Error updating empleado:', err);
    res.status(500).json({ error: 'Error updating empleado' });
  }
}

// DELETE /:id - remove empleado
empleadoCtrl.deleteEmpleado = async (req, res) => {
  try {
    await Empleado.findByIdAndRemove(req.params.id);
    res.json({ status: 'Empleado ha sido removido' });
  } catch (err) {
    console.error('Error deleting empleado:', err);
    res.status(500).json({ error: 'Error deleting empleado' });
  }
}

module.exports = empleadoCtrl;