import { pool } from "./db.js";

// Obtener todas
export const getCotizaciones = async (req, res) => {
    const [rows] = await pool.query(`
        SELECT c.*, cl.nombre 
        FROM cotizaciones c
        JOIN clientes cl ON c.id_cliente = cl.id_cliente
    `);
    res.json(rows);
};

// Obtener cotizaciones por cliente
export const getCotizacionesByCliente = async (req, res) => {
    const { id_cliente } = req.params;

    try {
        const [rows] = await pool.query(`
            SELECT c.*, cl.nombre 
            FROM cotizaciones c
            JOIN clientes cl ON c.id_cliente = cl.id_cliente
            WHERE c.id_cliente = ?
        `, [id_cliente]);

        if (rows.length === 0) {
            return res.status(404).json({
                message: "No hay cotizaciones para este cliente"
            });
        }

        res.json(rows);

    } catch (error) {
        res.status(500).json({ message: "Error del servidor" });
    }
};

// Crear cotización
export const createCotizacion = async (req, res) => {
    const {
        id_cliente,
        fecha_ini_viaje,
        fecha_fin_viaje,
        destino,
        cant_adultos,
        cant_menores,
        hotel,
        precio,
        estado,
        doc_cotizacion
    } = req.body;

    const [result] = await pool.query(`
        INSERT INTO cotizaciones(
            id_cliente, fecha_ini_viaje, fecha_fin_viaje,
            destino, cant_adultos, cant_menores,
            hotel, precio, estado, doc_cotizacion
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
        id_cliente,
        fecha_ini_viaje,
        fecha_fin_viaje,
        destino,
        cant_adultos,
        cant_menores,
        hotel,
        precio,
        estado,
        doc_cotizacion
    ]);

    res.json({ id_cotizacion: result.insertId });
};