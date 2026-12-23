
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const users = await db.query('SELECT COUNT(*) FROM users');
        const opportunities = await db.query('SELECT COUNT(*) FROM opportunities');
        const applications = await db.query('SELECT COUNT(*) FROM applications');
        const donations = await db.query('SELECT COUNT(*) FROM donations');

        res.json({
            total_users: Number(users.rows[0].count),
            total_opportunities: Number(opportunities.rows[0].count),
            total_applications: Number(applications.rows[0].count),
            total_donations: Number(donations.rows[0].count)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
