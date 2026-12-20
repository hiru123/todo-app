const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

module.exports = (pool) => {

  // Apply auth middleware to ALL routes in this file
  router.use(authMiddleware);

  // GET all tasks for the logged-in user
  router.get('/', async (req, res) => {
    try {
      const result = await pool.query(
        'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
        [req.userId]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // CREATE a new task
  router.post('/', async (req, res) => {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    try {
      const result = await pool.query(
        'INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *',
        [req.userId, title]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // UPDATE a task (edit title or toggle completed)
  router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    try {
      // Check task belongs to this user first
      const taskCheck = await pool.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, req.userId]
      );

      if (taskCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      const result = await pool.query(
        'UPDATE tasks SET title = COALESCE($1, title), completed = COALESCE($2, completed) WHERE id = $3 AND user_id = $4 RETURNING *',
        [title, completed, id, req.userId]
      );

      res.json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  });

  // DELETE a task
  router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
      const result = await pool.query(
        'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
        [id, req.userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      res.json({ message: 'Task deleted successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  });

  return router;
};