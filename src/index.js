import express from "express";

//crear instancia
const app = express();
const port = 8000;

//especificar JSON
app.use(express.json());

//mi primer endpoint
app.get("/get-test", (req, res) => {
    res.status(200).json({
        "id": 1,
        "firstName": "Juan",
        "lastName": "Pérez",
        "age": 20,
        "email": "juan.perez@email.com",
        "phone": "+503 7000 0000",
        "address": {
            "country": "El Salvador",
            "city": "San Salvador"
        },
        "isActive": true,
        "courses": ["Matemáticas", "Programación", "Base de Datos"]
    })



});

app.post("/post-test", (req, res) => {
    res.status(200).json({
        "id": 2,
        "firstName": "Maria",
        "lastName": "Gómez",
        "age": 22,
        "email": "maria.gomez@email.com",
        "phone": "+503 7111 2222",
        "address": {
            "country": "El Salvador",
            "city": "Santa Ana"
        },
        "isActive": true,
        "courses": ["Diseño Web", "Programación", "Inglés"]
    });
});

app.put("/put-test", (req, res) => {
    res.status(200).json({
        "id": 3,
        "firstName": "Carlos",
        "lastName": "López",
        "age": 19,
        "email": "carlos.lopez@email.com",
        "phone": "+503 7222 3333",
        "address": {
            "country": "El Salvador",
            "city": "San Miguel"
        },
        "isActive": false,
        "courses": ["Física", "Algoritmos"]
    });
});
app.delete("/delete-test", (req, res) => {
    res.status(200).json({
        "id": 4,
        "firstName": "Sofia",
        "lastName": "Martínez",
        "age": 21,
        "email": "sofia.martinez@email.com",
        "phone": "+503 7333 4444",
        "address": {
            "country": "El Salvador",
            "city": "La Libertad"
        },
        "isActive": true,
        "courses": ["Base de Datos", "Redes", "Ciberseguridad"]
    });
});

//crear el servidor y que escuche en el puerto 8000
app.listen(port, () => {
    console.log({ message: `Servidor corriendo en el puerto http://localhost:${port}` });
});