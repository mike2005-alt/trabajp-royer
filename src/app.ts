import express from "express";
import cors from "cors";
import path from "path";
import telasRouter from "./routes/telas.routes";
import authRouter from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

// sirve la página de prueba (public/index.html) en http://localhost:3000/
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/auth", authRouter);
app.use("/telas", telasRouter);

app.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
    console.log("Abre http://localhost:3000 en tu navegador para probar la app");
});
