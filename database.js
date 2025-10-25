require('dotenv').config();
const mongoose = require('mongoose');

// Prefer an explicitly provided env var, then the Atlas string, then localhost
const atlasUri = 'mongodb+srv://nickalv2024_db_user:1qVxp5fpfJyMbqLg@cluster0.azwzb9j.mongodb.net/usuarios_db?retryWrites=true&w=majority';
const URI = process.env.MONGO_URI || atlasUri || 'mongodb://127.0.0.1/usuarios_db';

mongoose.connect(URI)
  .then(() => console.log('DB CONECTADA'))
  .catch(err => console.error('Error connecting to DB:', err));

module.exports = mongoose;
