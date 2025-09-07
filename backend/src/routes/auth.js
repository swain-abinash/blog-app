const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Signup
router.post('/signup', async (req,res,next)=>{
  try{
    const { name, email, password } = req.body;
    if(!email || !password) return res.status(400).json({error:'Missing email or password'});
    const [exists] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if(exists.length) return res.status(400).json({error:'Email exists'});
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)', [name,email,hash]);
    const token = jwt.sign({ id: result.insertId, email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ token });
  }catch(err){ next(err) }
});

// Login

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing email or password' });
    }

    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (!rows.length) {
      // Return 200 OK with message instead of failing
      return res.status(200).json({ 
        token: null, 
        message: 'You have not signed up yet. Please sign up first!' 
      });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);

    if (!ok) {
      // Wrong password → can still fail
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.json({ token });
  } catch (err) {
    next(err);
  }
});

// routes/auth.js
router.post('/logout', (req, res) => {
  // If using JWT, just send success; actual token invalidation requires a blacklist
  return res.status(200).json({ message: 'Logged out successfully' });
});


module.exports = router;
