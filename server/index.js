const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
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

const mongoUri = process.env.MONGODB_URI;
const client = new MongoClient(mongoUri);
let eventsCollection;

async function getEventsCollection() {
  if (!eventsCollection) {
    await client.connect();
    const db = client.db('socialServeDB');
    eventsCollection = db.collection('events');
  }
  return eventsCollection;
}

app.get('/', (req, res) => {
  res.send('Social Development Events Server is running');
});

app.get('/api/auth-check', verifyToken, (req, res) => {
  res.json({
    ok: true,
    user: {
      id: req.user.sub,
      email: req.user.email,
    },
  });
});

app.get('/api/events/recent', async (req, res) => {
  try {
    const collection = await getEventsCollection();
    const today = new Date().toISOString().split('T')[0];

    const recentEvents = await collection
      .find({ eventDate: { $gte: today } })
      .sort({ eventDate: 1 })
      .limit(6)
      .toArray();

    res.json(recentEvents);
  } catch (error) {
    console.error('Error fetching recent upcoming events:', error);
    res.status(500).json({ message: 'Failed to load recent upcoming events' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
