import express from "express";
import cors from "cors";
import { errorHendler } from "./middleware/errorHandler.js";

const app = express();

// Configurações do CORS para permitir acesso à API
app.use(cors({
    origin: "*", // Permite que a API seja acessada de qualquer origem
    methods: ["GET", "POST", "PUT", "DELETE"], // Métodos HTTP permitidos
    credentials: true, // Permite envio de cookies e autenticação
}));

// Permite que o Express interprete requisições com corpo em formato JSON
app.use(express.json());

// Middleware para tratar rotas não encontradas
app.use((req, res) => {
    res.status(404).json({
        error: "Recurso não encontrado"
    });
});

app.use(errorHendler);

export default app;
