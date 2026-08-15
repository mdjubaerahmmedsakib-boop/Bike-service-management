const express = require("express");
const db = require("../db");

const router = express.Router();



router.get("/", (req, res) => {

    const sql = "SELECT * FROM services";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to get services",
                error: err.message
            });
        }

        res.json(results);
    });

});



router.get("/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM services WHERE id = ?";

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to get service",
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.json(results[0]);
    });

});


module.exports = router;