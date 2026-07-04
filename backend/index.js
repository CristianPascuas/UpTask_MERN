//const express = require('express');
import express from 'express';
import connectarDB from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';
import usuaripoRoutes from './routes/usuarioRoutes.js';
import proyectoRoutes from './routes/proyectoRoutes.js';
import tareaRoutes from './routes/tareaRoutes.js';

const app = express();
app.use(express.json());

dotenv.config();
connectarDB();

//configurar CORS
//blacklist y whitelist: estas son las dos formas de configurar CORS, 
//la blacklist es para bloquear dominios y la whitelist es para permitir dominios
const whitelist = [process.env.FRONTEND_URL];

const corsOptions = {
    origin: function(origin, callback) {
        if(whitelist.includes(origin)) {
            //puede consultar la api
            callback(null, true);
        } else {
            //no esta permitido el req
            callback(new Error("No permitido por CORS"));
        }
    }
}
app.use(cors(corsOptions));

//routing
app.use('/api/usuarios', usuaripoRoutes);
app.use('/api/proyectos', proyectoRoutes);
app.use('/api/tareas', tareaRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});
