require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const portfolioRoutes = require('./routes/portfolioRoutes');

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Use portfolio routes
app.use('/', portfolioRoutes);

// 404 handler for routes not found
app.use((req, res, next) => {
  res.status(404).render('404', { 
    title: '404 - Page Not Found', 
    message: 'The page you are looking for does not exist or has been moved.' 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('500', { 
    title: '500 - Internal Server Error',
    message: 'Oops, something went wrong on our end. Please try again later.' 
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`📂 Workspace: C:\\Users\\_ARFU_\\portfolio`);
  console.log(`==================================================`);
});

module.exports = app;
