const express = require('express');
const cors = require('cors');
require('dotenv').config();
const verifyToken = require('./middleware/verifyToken');

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Social Development Events Server is running');
});

// Protected route example to verify JWT validation
app.get('/api/auth-check', verifyToken, (req, res) => {
  res.json({
    ok: true,
    user: {
      id: req.user.sub,
      email: req.user.email,
    },
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
