require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // needed for Supabase
});
//after creation of pool, we can test the connection
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes(pool));

//Task routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes(pool));

// Test route
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Test database connection
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ success: true, time: result.rows[0].now });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});