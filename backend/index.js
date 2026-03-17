const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const port=5000;

// Create an instance of Express
const app = express();

// Enable CORS and JSON parsing middleware
app.use(cors());
app.use(express.json());

// PostgreSQL pool connection
const pool = new Pool({
  user: 'postgres',       // PostgreSQL username
  host: 'localhost',          // Hostname
  database: 'zero to hero',   // Database name
  password: 'asma99', // Password
  port: 5432,                 // Port number
});

// Route for handling student registration form submission
app.post('/api/register', async (req, res) => {
  const { name, email,mob,age,city,dept } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO student (name, email,mob,age,city,dept) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, email,mob,age,city,dept]
    );
    res.status(201).json(result.rows[0]); // Return the inserted student data
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start the server on port 5000
app.listen(port, () => {
  console.log('Server running on http://localhost:5000');
});
