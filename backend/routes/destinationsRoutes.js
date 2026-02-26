const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all destinations
router.get("/destinations", (req, res) => {
    db.query("SELECT * FROM destinations", (err, results) => {
        if (err) {
            console.error("Error fetching destinations:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json(results);
    });
});

// Get destination by ID
router.get("/destinations/:id", (req, res) => {
    const id = req.params.id;
    db.query("SELECT * FROM destinations WHERE destination_id = ?", [id], (err, results) => {
        if (err) {
            console.error("Error fetching destination by ID:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ success: false, message: "Destination not found" });
        }
        res.json(results[0]);
    });
});

module.exports = router;
