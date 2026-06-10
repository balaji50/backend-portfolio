const router  = require('express').Router();
const { body, validationResult } = require('express-validator');
const Contact  = require('../models/Contact');

const validateContact = [
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('message').isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
];

// POST /api/contact  – submit a message
router.post('/', validateContact, async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });

  try {
    const msg = await new Contact(req.body).save();
    res.status(201).json({ message: 'Message received! I\'ll get back to you soon.', id: msg._id });
  } catch (err) { next(err); }
});

// GET /api/contact  – retrieve all messages (admin)
router.get('/', async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) { next(err); }
});

// PATCH /api/contact/:id/read
router.patch('/:id/read', async (req, res, next) => {
  try {
    const msg = await Contact.findByIdAndUpdate(
      req.params.id, { read: true }, { new: true }
    );
    if (!msg) return res.status(404).json({ error: 'Message not found' });
    res.json(msg);
  } catch (err) { next(err); }
});

// DELETE /api/contact/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
