import { Router } from 'express';
import pool from '../db/index.js';

const router = Router();

// GET all events (ordered by date and time)
router.get('/', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY date ASC, time ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// POST create an event
router.post('/', async (req, res) => {
  const { title, date, time } = req.body;
  if (!title?.trim() || !date || !time) {
    return res.status(400).json({ error: 'Title, date, and time are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO events (title, date, time) VALUES ($1, $2, $3) RETURNING *',
      [title.trim(), date, time]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating event:', err);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// DELETE an event
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM events WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error('Error deleting event:', err);
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// PUT update an event
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, date, time } = req.body;
  if (!title?.trim() || !date || !time) {
    return res.status(400).json({ error: 'Title, date, and time are required' });
  }
  try {
    const result = await pool.query(
      'UPDATE events SET title = $1, date = $2, time = $3 WHERE id = $4 RETURNING *',
      [title.trim(), date, time, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating event:', err);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

export default router;
