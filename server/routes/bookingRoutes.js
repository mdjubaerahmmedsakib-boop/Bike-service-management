const express = require("express");
const db = require("../db");

const router = express.Router();


// =====================================================
// 1. GET ALL BOOKINGS
// GET /api/bookings
// =====================================================

router.get("/", (req, res) => {

    const sql = `
        SELECT *
        FROM bookings
        ORDER BY id DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to get bookings",
                error: err.message
            });
        }

        res.json(results);
    });

});


// =====================================================
// 2. GET BOOKINGS BY USER ID
// GET /api/bookings/user/:userId
// =====================================================

router.get("/user/:userId", (req, res) => {

    const userId = req.params.userId;

    const sql = `
        SELECT *
        FROM bookings
        WHERE user_id = ?
        ORDER BY id DESC
    `;

    db.query(sql, [userId], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to get user bookings",
                error: err.message
            });
        }

        res.json(results);
    });

});


// =====================================================
// 3. GET SINGLE BOOKING
// GET /api/bookings/:id
// =====================================================

router.get("/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT *
        FROM bookings
        WHERE id = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to get booking",
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json(results[0]);
    });

});


// =====================================================
// 4. CREATE NEW BOOKING
// POST /api/bookings
// =====================================================

router.post("/", (req, res) => {

    const {
        user_id,
        service_id,
        bike_model,
        booking_date,
        description
    } = req.body;


    // Check required fields
    if (!user_id || !service_id || !bike_model || !booking_date) {

        return res.status(400).json({
            message: "Please provide all required fields",
            required: [
                "user_id",
                "service_id",
                "bike_model",
                "booking_date"
            ]
        });

    }


    const sql = `
        INSERT INTO bookings
        (
            user_id,
            service_id,
            bike_model,
            booking_date,
            description,
            status
        )
        VALUES (?, ?, ?, ?, ?, 'Pending')
    `;


    db.query(
        sql,
        [
            user_id,
            service_id,
            bike_model,
            booking_date,
            description || ""
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Booking failed",
                    error: err.message
                });

            }


            res.status(201).json({
                message: "Booking created successfully",
                booking_id: result.insertId
            });

        }
    );

});


// =====================================================
// 5. UPDATE BOOKING STATUS
// PUT /api/bookings/:id/status
// =====================================================

router.put("/:id/status", (req, res) => {

    const id = req.params.id;

    const { status } = req.body;


    // Check status
    if (!status) {

        return res.status(400).json({
            message: "Status is required"
        });

    }


    // Allowed statuses
    const allowedStatus = [
        "Pending",
        "Accepted",
        "Completed",
        "Cancelled"
    ];


    if (!allowedStatus.includes(status)) {

        return res.status(400).json({
            message: "Invalid status",
            allowedStatus: allowedStatus
        });

    }


    const sql = `
        UPDATE bookings
        SET status = ?
        WHERE id = ?
    `;


    db.query(
        sql,
        [status, id],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Failed to update booking status",
                    error: err.message
                });

            }


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    message: "Booking not found"
                });

            }


            res.json({
                message: "Booking status updated successfully",
                booking_id: id,
                status: status
            });

        }
    );

});


// =====================================================
// 6. DELETE BOOKING
// DELETE /api/bookings/:id
// =====================================================

router.delete("/:id", (req, res) => {

    const id = req.params.id;


    const sql = `
        DELETE FROM bookings
        WHERE id = ?
    `;


    db.query(sql, [id], (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Failed to delete booking",
                error: err.message
            });

        }


        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Booking not found"
            });

        }


        res.json({
            message: "Booking deleted successfully",
            booking_id: id
        });

    });

});


module.exports = router;