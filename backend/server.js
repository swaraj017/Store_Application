const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
const db = require('./models');

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const storeRoutes = require('./routes/store.routes');
const ratingRoutes = require('./routes/rating.routes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Store Rating Platform API' });
});

// Set port and start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Sync database - only if DB_SYNC env var is true
if (process.env.DB_SYNC === 'true') {
  db.sequelize.sync({ force: false }).then(() => {
    console.log('Database synchronized');
  }).catch(err => {
    console.error('Failed to sync database:', err);
    console.log('Continuing without database connection...');
  });
} else {
  console.log('Skipping database sync. Running in development mode without database.');
}