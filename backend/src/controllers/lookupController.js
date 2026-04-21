// src/controllers/lookupController.js
import pool from '../config/db.js';

export async function getBarangays(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name FROM barangays ORDER BY name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
}

export async function getCropTypes(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, emoji FROM crop_types ORDER BY name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
}