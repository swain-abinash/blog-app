const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /posts
router.get('/', async (req,res,next)=>{
  try{
    const [rows] = await db.query('SELECT p.*, u.name as author FROM posts p LEFT JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC');
    res.json(rows);
  }catch(err){ next(err) }
});

// GET /posts/:id
router.get('/:id', async (req,res,next)=>{
  try{
    const [rows] = await db.query('SELECT p.*, u.name as author FROM posts p LEFT JOIN users u ON p.user_id = u.id WHERE p.id = ?', [req.params.id]);
    if(!rows.length) return res.status(404).json({error:'Not found'});
    res.json(rows[0]);
  }catch(err){ next(err) }
});

// POST /posts
router.post('/', async (req,res,next)=>{
  try{
    const { title, content, user_id } = req.body;
    const [result] = await db.query('INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)', [user_id || null, title, content]);
    const insertId = result.insertId;
    const [rows] = await db.query('SELECT p.*, u.name as author FROM posts p LEFT JOIN users u ON p.user_id = u.id WHERE p.id = ?', [insertId]);
    res.status(201).json(rows[0]);
  }catch(err){ next(err) }
});

// DELETE /posts/:id
router.delete('/:id', async (req,res,next)=>{
  try{
    await db.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    res.json({deleted:true});
  }catch(err){ next(err) }
});

module.exports = router;
