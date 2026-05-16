const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mahesh@2005',
  database: 'ecommerce'
});

db.connect((err) => {
  if (err) {
    console.log('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});

const SECRET_KEY = 'myshop_secret_123';

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);
  db.query(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, hashedPassword],
    (err, result) => {
      if (err) {
        res.status(500).json({ error: 'Email already exists' });
      } else {
        res.json({ message: 'User registered successfully!' });
      }
    }
  );
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err || results.length === 0) {
      res.status(401).json({ error: 'User not found' });
    } else {
      const user = results[0];
      const isMatch = bcrypt.compareSync(password, user.password);
      if (isMatch) {
        const token = jwt.sign({ id: user.id, name: user.name }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ message: 'Login successful!', token, name: user.name });
      } else {
        res.status(401).json({ error: 'Wrong password' });
      }
    }
  });
});
app.post('/orders', (req, res) => {
  const { email, cart } = req.body;
  const values = cart.map(item => [email, item.name, item.price]);
  db.query(
    'INSERT INTO orders (user_email, product_name, price) VALUES ?',
    [values],
    (err, result) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ message: 'Order placed successfully!' });
      }
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});