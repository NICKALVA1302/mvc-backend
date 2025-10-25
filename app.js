const express=require('express');
const morgan=require('morgan');
const cors = require('cors');

const app=express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//settings
app.set('puerto',process.env.PORT|| 3000);
app.set('nombreApp','Gestión de empleados');
app.use(morgan('dev'));
app.use('/api/empleados', require('./src/routes/empleados.routes'));

module.exports=app;
