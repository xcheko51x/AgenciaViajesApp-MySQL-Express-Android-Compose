import express from "express";
import cors from "cors";

import clientesRoutes from "./clientes.routes.js";
import cotizacionesRoutes from "./cotizaciones.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", clientesRoutes);
app.use("/api", cotizacionesRoutes);

app.listen(process.env.PORT || 3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});