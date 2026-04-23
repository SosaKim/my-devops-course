const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@db:5432/devops';
const pool = new Pool({ connectionString });

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS courses (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      modules JSONB DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);
}

// Create additional tables for enrollments and contacts
async function initExtra() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS enrollments (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      notes TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);
}

app.get('/api/health', async (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/courses', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM courses ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db_error' });
  }
});

app.post('/api/courses', async (req, res) => {
  const { title, description, modules } = req.body;
  if (!title) return res.status(400).json({ error: 'title_required' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO courses (title, description, modules) VALUES ($1,$2,$3) RETURNING *',
      [title, description || '', JSON.stringify(modules || [])]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db_error' });
  }
});

app.post('/api/enroll', async (req, res) => {
  const { name, email, notes } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name_email_required' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO enrollments (name, email, notes) VALUES ($1,$2,$3) RETURNING *',
      [name, email, notes || '']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db_error' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'invalid' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1,$2,$3) RETURNING *',
      [name, email, message]
    );
    res.status(201).json({ success: true, id: rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db_error' });
  }
});

const port = process.env.PORT || 4000;
init()
  .then(async () => {
    await initExtra();
    app.listen(port, () => {
      console.log(`API server listening on ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to init DB', err);
    process.exit(1);
  });

