const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
require('dotenv').config();

// Custom 6-character alphanumeric generator
const generateId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

const app = express();
const PORT = process.env.PORT || 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
const db = new Database('urls.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    original_url TEXT NOT NULL,
    short_id TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// API Endpoints

// 1. Shorten URL
app.post('/api/shorten', (req, res) => {
  const { original_url } = req.body;

  if (!original_url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // Check if URL already exists
    const existing = db.prepare('SELECT short_id FROM urls WHERE original_url = ?').get(original_url);
    if (existing) {
      return res.json({ short_id: existing.short_id, short_url: `${req.protocol}://${req.get('host')}/${existing.short_id}` });
    }

    // Create new short ID
    const short_id = generateId();
    const stmt = db.prepare('INSERT INTO urls (original_url, short_id) VALUES (?, ?)');
    stmt.run(original_url, short_id);

    res.json({ 
      short_id, 
      short_url: `${req.protocol}://${req.get('host')}/${short_id}` 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 2. Get All URLs
app.get('/api/urls', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM urls ORDER BY created_at DESC').all();
    const urls = rows.map(row => ({
      ...row,
      short_url: `${req.protocol}://${req.get('host')}/${row.short_id}`
    }));
    res.json(urls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 3. Redirection
app.get('/:short_id', (req, res) => {
  const { short_id } = req.params;
  try {
    const row = db.prepare('SELECT original_url FROM urls WHERE short_id = ?').get(short_id);
    if (row) {
      // Ensure the URL has a protocol
      let url = row.original_url;
      if (!/^https?:\/\//i.test(url)) {
        url = 'http://' + url;
      }
      return res.redirect(url);
    } else {
      return res.status(404).send('URL not found');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal server error');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
