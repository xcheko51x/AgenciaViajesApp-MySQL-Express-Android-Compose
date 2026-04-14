import { pool } from "./db.js";

// Obtener todos
export const getClientes = async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM clientes");
    res.json(rows);
};

// Obtener por ID
export const getCliente = async (req, res) => {
    const [rows] = await pool.query(
        "SELECT * FROM clientes WHERE id_cliente = ?",
        [req.params.id]
    );

    if (rows.length === 0) {
        return res.status(404).json({ message: "Cliente no encontrado" });
    }

    res.json(rows[0]);
};

// Crear
export const createCliente = async (req, res) => {
    const { nombre, email, telefono } = req.body;

    const [result] = await pool.query(
        "INSERT INTO clientes(nombre, email, telefono) VALUES (?, ?, ?)",
        [nombre, email, telefono]
    );

    res.json({ id_cliente: result.insertId });
};

// Actualizar
export const updateCliente = async (req, res) => {
    const { nombre, email, telefono } = req.body;

    await pool.query(
        "UPDATE clientes SET nombre=?, email=?, telefono=? WHERE id_cliente=?",
        [nombre, email, telefono, req.params.id]
    );

    res.sendStatus(204);
};

// Eliminar
export const deleteCliente = async (req, res) => {
    await pool.query(
        "DELETE FROM clientes WHERE id_cliente=?",
        [req.params.id]
    );

    res.sendStatus(204);
};