const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../controllers/projectController');
const authMiddleware = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// GET /api/projects - fetch all projects
router.get('/', getAll);
// GET /api/projects/:id - fetch one
router.get('/:id', getById);
// POST /api/projects - create (admin only)
router.post('/',
  authMiddleware,
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('shortDescription').trim().notEmpty().withMessage('Short description is required'),
  body('fullDescription').trim().notEmpty().withMessage('Full description is required'),
  body('tags').isArray().withMessage('Tags must be an array'),
  body('tags').custom((arr) => arr.every(tag => ['Web', 'ML/Research', 'Systems'].includes(tag))).withMessage('Invalid tags'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    create(req, res);
  }
);
// PUT /api/projects/:id - update (admin only)
router.put('/:id',
  authMiddleware,
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('shortDescription').optional().trim().notEmpty().withMessage('Short description cannot be empty'),
  body('fullDescription').optional().trim().notEmpty().withMessage('Full description cannot be empty'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('tags').optional().custom((arr) => arr.every(tag => ['Web', 'ML/Research', 'Systems'].includes(tag))).withMessage('Invalid tags'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    update(req, res);
  }
);
// DELETE /api/projects/:id - delete (admin only)
router.delete('/:id',
  authMiddleware,
  (req, res) => {
    remove(req, res);
  }
);

module.exports = router;