const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const portfolioController = require('../controllers/portfolioController');

// Home page route
router.get('/', portfolioController.getHome);

// Download Resume route
router.get('/download-resume', portfolioController.downloadResume);

// Contact form submission route with validations
router.post('/contact', [
  body('name').trim().notEmpty().withMessage('Name is required').escape(),
  body('email').trim().isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  body('subject').trim().notEmpty().withMessage('Subject is required').escape(),
  body('message').trim().notEmpty().withMessage('Message content is required').escape()
], portfolioController.submitContact);

module.exports = router;
