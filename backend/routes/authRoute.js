const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// 🔐 fake admin (later from DB)
const admin = {
    id: 1,
    username: "nigest",
    password: bcrypt.hashSync("nigest123", 10)
};

// LOGIN
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username !== admin.username) {
        return res.status(401).json({ message: "Invalid username" });
    }

    const isMatch = bcrypt.compareSync(password, admin.password);

    if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
    }

    // generate token
    const token = jwt.sign(
        { id: admin.id, username: admin.username },
        "SECRET_KEY",
        { expiresIn: "1h" }
    );

    res.json({
        message: "Login successful",
        token
    });
});

module.exports = router;