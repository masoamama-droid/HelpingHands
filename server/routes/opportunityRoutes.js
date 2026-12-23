
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all opportunities
router.get('/', async (req, res) => {
    try {
        const result = await db.query(
            'SELECT * FROM opportunities ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create an opportunity
router.post('/', async (req, res) => {
    try {
        const {
            title,
            description,
            location,
            required_volunteers
        } = req.body;

        const result = await db.query(
            `INSERT INTO opportunities
            (title, description, location, required_volunteers)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [title, description, location, required_volunteers || 1]
        );

        res.status(201).json({
            message: 'Opportunity created successfully!',
            opportunity: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
