const express = require("express");
const router = express.Router();
const pool = require("../database/db");
const authMiddleware=require("../middleware/authMiddleware");

//  CREATE CUSTOMER
router.post("/customers",authMiddleware, async (req, res) => {
    try {
        const { name, email, account_number } = req.body;

        const result = await pool.query(
            "INSERT INTO customers (name, email, account_number) VALUES ($1, $2, $3) RETURNING *",
            [name, email, account_number]
        );

        res.json({
            message: "Customer created successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET ALL CUSTOMERS
router.get("/customers",authMiddleware, async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM customers");

        res.json({
            message: "Customers fetched successfully",
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//  UPDATE CUSTOMER
router.put("/customers/:id",authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, account_number } = req.body;

        const result = await pool.query(
            "UPDATE customers SET name=$1, email=$2, account_number=$3 WHERE id=$4 RETURNING *",
            [name, email, account_number, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({
            message: "Customer updated successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//  DELETE CUSTOMER
router.delete("/customers/:id",authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM customers WHERE id=$1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({
            message: "Customer deleted successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;