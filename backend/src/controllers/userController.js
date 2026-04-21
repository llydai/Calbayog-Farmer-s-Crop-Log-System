// src/controllers/userController.js
import bcrypt from 'bcryptjs';
import pool from '../config/db.js';

const SELECT_USERS = `
  SELECT u.id, u.name, u.email, u.role, u.avatar, u.contact,
         u.farm_location AS farmLocation, u.farm_size AS farmSize,
         u.created_at,
         b.name AS barangay, u.barangay_id
  FROM users u
  LEFT JOIN barangays b ON b.id = u.barangay_id
`;

export async function getAll(req, res) {
  try {
    const [rows] = await pool.query(SELECT_USERS + ' ORDER BY u.created_at ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
}

export async function getOne(req, res) {
  try {
    const [rows] = await pool.query(SELECT_USERS + ' WHERE u.id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'User not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
}

export async function create(req, res) {
  try {
    const { name, email, password, role, barangay, contact, farmLocation, farmSize } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Farmer name is required.' });
    }

    if (email && email.trim()) {
      const [existing] = await pool.query(
        'SELECT id FROM users WHERE email = ?', [email.trim()]
      );
      if (existing.length) return res.status(409).json({ error: 'Email already in use.' });
    }

    let barangayId = null;
    if (barangay) {
      const [b] = await pool.query('SELECT id FROM barangays WHERE name = ?', [barangay]);
      barangayId = b[0]?.id ?? null;
    }

    const [countRows] = await pool.query('SELECT COUNT(*) AS cnt FROM users');
    const newId = `U${String(countRows[0].cnt + 1).padStart(3, '0')}`;

    let hash = null;
    if (password && password.trim()) {
      hash = await bcrypt.hash(password.trim(), 10);
    } else if (email && email.trim()) {
      return res.status(400).json({ error: 'Password is required when creating a login account.' });
    }

    await pool.query(
      `INSERT INTO users
         (id, name, email, password, role, barangay_id, avatar, contact, farm_location, farm_size)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newId,
        name.trim(),
        email?.trim() || null,
        hash,
        role || 'farmer',
        barangayId,
        name.trim()[0].toUpperCase(),
        contact?.trim() || null,
        farmLocation?.trim() || null,
        farmSize?.trim() || null,
      ]
    );

    const actorId   = req.user?.id   || newId;
    const actorName = req.user?.name || name.trim();
    await pool.query(
      'INSERT INTO audit_log (user_id, user_name, action) VALUES (?, ?, ?)',
      [actorId, actorName, `Added farmer: ${name.trim()}`]
    );

    const [newUser] = await pool.query(SELECT_USERS + ' WHERE u.id = ?', [newId]);
    res.status(201).json(newUser[0]);
  } catch (err) {
    console.error('create user:', err);
    res.status(500).json({ error: 'Server error.' });
  }
}

export async function update(req, res) {
  try {
    const { name, contact, password, currentPassword, farmLocation, farmSize } = req.body;
    const userId = req.params.id;

    if (req.user.id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied.' });
    }

    if (password) {
      if (!currentPassword) return res.status(400).json({ error: 'Current password required.' });
      const [[u]] = await pool.query('SELECT password FROM users WHERE id = ?', [userId]);
      if (!u.password) return res.status(400).json({ error: 'This account has no password set.' });
      const match = await bcrypt.compare(currentPassword, u.password);
      if (!match) return res.status(401).json({ error: 'Current password is incorrect.' });
      const hash = await bcrypt.hash(password, 10);
      await pool.query('UPDATE users SET password = ? WHERE id = ?', [hash, userId]);
    }

    const fields = [];
    const vals   = [];

    if (name) {
      fields.push('name = ?');   vals.push(name.trim());
      fields.push('avatar = ?'); vals.push(name.trim()[0].toUpperCase());
    }
    if (contact !== undefined) {
      fields.push('contact = ?'); vals.push(contact?.trim() || null);
    }
    if (farmLocation !== undefined) {
      fields.push('farm_location = ?'); vals.push(farmLocation?.trim() || null);
    }
    if (farmSize !== undefined) {
      fields.push('farm_size = ?'); vals.push(farmSize?.trim() || null);
    }

    if (fields.length) {
      vals.push(userId);
      await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, vals);
    }

    await pool.query(
      'INSERT INTO audit_log (user_id, user_name, action) VALUES (?, ?, ?)',
      [req.user.id, req.user.name, `Updated profile: ${userId}`]
    );

    const [updated] = await pool.query(SELECT_USERS + ' WHERE u.id = ?', [userId]);
    res.json(updated[0]);
  } catch (err) {
    console.error('update user:', err);
    res.status(500).json({ error: 'Server error.' });
  }
}

export async function remove(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, role FROM users WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'User not found.' });
    if (rows[0].role === 'admin') return res.status(403).json({ error: 'Cannot delete admin accounts.' });

    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);

    await pool.query(
      'INSERT INTO audit_log (user_id, user_name, action) VALUES (?, ?, ?)',
      [req.user.id, req.user.name, `Deleted user: ${rows[0].name}`]
    );

    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
}