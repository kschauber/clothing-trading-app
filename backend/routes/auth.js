const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');

const router = express.Router();

// POST /auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({ error: 'Email, username, and password are required' });
    }

    const existingEmail = await pool.query('SELECT user_id FROM users WHERE user_email = $1', [email]);
    if (existingEmail.rows.length > 0) {
      return res.status(409).json({ error: 'That email is already registered' });
    }

    const existingUser = await pool.query('SELECT user_id FROM users WHERE user_name = $1', [username]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'That username is already taken' });
    }

    // Scramble the password before saving. 10 is how much work the hash does.
    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (user_email, user_name, password_hash) VALUES ($1, $2, $3) RETURNING user_id AS id, user_email AS email, user_name AS username',
      [email, username, passwordHash]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await pool.query(
      'SELECT user_id, user_email, user_name, password_hash FROM users WHERE user_email = $1',
      [email]
    );
    const user = result.rows[0];

    // Same message for "no such user" and "wrong password" so attackers can't tell which
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({ id: user.user_id, email: user.user_email, username: user.user_name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;