
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all donations
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM donations ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a donation pledge
router.post('/', async (req, res) => {
  try {
    const { donor_name, item_name, quantity } = req.body;

    const result = await db.query(
      `INSERT INTO donations (donor_name, item_name, quantity)
       VALUES ($1, $2, $3) RETURNING *`,
      [donor_name, item_name, quantity]
    );

    res.status(201).json({
      message: 'Donation recorded successfully!',
      donation: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
