const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const authMiddleware = require('../middleware/auth');
const { getAdminMessages } = require('../controllers/contactController');

// POST /api/contact - public contact form
router.post('/',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().notEmpty().withMessage('Email is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const msg = new Message({
      name: req.body.name,
      email: req.body.email,
      subject: req.body.subject,
      message: req.body.message,
      read: false
    });
    msg.save()
      .then(() => res.status(201).json({ message: 'Message sent successfully' }))
      .catch(err => res.status(500).json({ error: 'Failed to send message' }));
  }
);

// GET /api/contact - admin only
router.get('/', authMiddleware, getAdminMessages);

module.exports = router;