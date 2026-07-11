require('dotenv').config();
const verificarApiKey = require('./middleware/auth');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let clientes = [
    { id: "1", nombre: "juan perez", correo: "juan@correo.com", telefono: "8095551234" },
    { id: "2", nombre: "maria rodriguez", correo: "maria@correo.com", telefono: "8295555678" }
];

app.get('/clientes', verificarApiKey, (req, res) => {
    res.json(clientes);
});

app.get('/clientes/:id', verificarApiKey, (req, res) => {
    const idBuscado = req.params.id;
    const cliente = clientes.find(c => c.id === idBuscado);

    if (!cliente) {
        return res.status(404).json({ mensaje: "cliente no encontrado" });
    }
    res.json(cliente);
});

app.post('/clientes', verificarApiKey, (req, res) => {
    const {nombre, correo, telefono } = req.body;

    if(!nombre || !correo || !telefono) {
       return res.status(400).json({ mensaje: "todos los campos son obligatorios." });
    }

    const nuevocliente = {
        id: date.now().toString(),
        nombre,
        correo,
        telefono
    };

    clientes.push(nuevoCliente);
    res.status(201).json({ mensaje: "cliente registrado existosamente", cliente: nuevoCliente });
});

app.listen(PORT, () => {
    console.log(`servidor corriendo en el puerto http://localhost:${PORT}`);
});






