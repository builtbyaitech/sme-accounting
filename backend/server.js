require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

const authRoutes = require('./routes/auth');
const accountsRoutes = require('./routes/accounts');
const journalsRoutes = require('./routes/journals');
const reportsRoutes = require('./routes/reports');
const businessRoutes = require('./routes/business');
const branchRoutes = require('./routes/branch');

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountsRoutes);
app.use('/api/journals', journalsRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/business', businessRoutes);
app.use('/api/branch', branchRoutes);

// Only connect if not already connected (prevents multiple connections in tests)
// if (mongoose.connection.readyState === 0) {
//   mongoose.connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
//   }).then(() => {
//     if (process.env.NODE_ENV !== 'test') {
//       console.log('MongoDB connected');
//     }
//   }).catch(err => {
//     console.error('MongoDB connection error:', err);
//   });
// }

if (mongoose.connection.readyState === 0) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      if (process.env.NODE_ENV !== 'test') {
        console.log('MongoDB connected');
      }
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
    });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;