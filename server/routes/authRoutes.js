const express = require("express");
const db = require("../db");

const router = express.Router();


router.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO users (name, email, password, role)
        VALUES (?, ?, ?, 'Customer')
    `;

    db.query(sql, [name, email, password], (err, result) => {

        if (err) {

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(400).json({
                    message: "Email already exists"
                });
            }

            return res.status(500).json({
                message: "Registration failed",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Registration successful",
            userId: result.insertId
        });

    });

});




router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    const sql = `
        SELECT id, name, email, role
        FROM users
        WHERE email = ? AND password = ?
    `;

    db.query(sql, [email, password], (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Login failed",
                error: err.message
            });

        }

        if (results.length === 0) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }

        res.json({
            message: "Login successful",
            user: results[0]
        });

    });

});


module.exports = router;