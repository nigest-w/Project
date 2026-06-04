const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./database/db");
const customerRoutes = require("./routes/customerRoute");
const authRoutes = require("./routes/authRoute");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// TEST API (like your WSO2 HelloCustomer API)
app.post("/api/hello-customer", (req, res) => {
    const { name } = req.body;

    res.json({
        message: `Hello Customer ${name || "Guest"} `,
        status: "SUCCESS"
    });
});

// server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

});

app.use("/api", authRoutes);
app.use("/api", customerRoutes);
app.get("/api/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database Connected Successfully",
            time: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
});