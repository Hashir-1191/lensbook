const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const serviceRoutes = require('./routes/serviceRoutes');


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('LensBook API is running');
});

const PORT = 5000;
app.use('/api/services', serviceRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
