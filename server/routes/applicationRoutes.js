
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Apply for an opportunity
router.post('/', async (req, res) => {
    try {
        const { user_id, opportunity_id } = req.body;

        const result = await db.query(
            `INSERT INTO applications (user_id, opportunity_id)
             VALUES ($1, $2) RETURNING *`,
            [user_id, opportunity_id]
        );

        res.status(201).json({
            message: 'Application submitted!',
            application: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View all applications
router.get('/', async (req, res) => {
    try {
        const result = await db.query(`
            SELECT applications.*, users.name AS volunteer_name,
            opportunities.title AS opportunity_title
            FROM applications
            JOIN users ON applications.user_id = users.id
            JOIN opportunities ON applications.opportunity_id = opportunities.id
            ORDER BY applications.applied_at DESC
        `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const result = await db.query(
            'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
            [status, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.json({
            message: 'Application status updated!',
            application: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const result = await db.query(
            'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
            [status, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.json({ message: 'Application status updated!', application: result.rows[0] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;
