const router  = require('express').Router();
const { body, validationResult } = require('express-validator');
const Project  = require('../models/Project');

// ── Validation middleware ────────────────────────────────────────────────────
const validateProject = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').optional().isIn(['web', 'mobile', 'backend', 'other'])
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });
  next();
};

// GET /api/projects  – list all (optionally filter by category or featured)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured)  filter.featured = req.query.featured === 'true';

    const projects = await Project.find(filter).sort({ featured: -1, order: 1 });
    res.json(projects);
  } catch (err) { next(err); }
});

// GET /api/projects/:id
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) { next(err); }
});

// POST /api/projects
router.post('/', validateProject, handleValidation, async (req, res, next) => {
  try {
    const project = await new Project(req.body).save();
    res.status(201).json(project);
  } catch (err) { next(err); }
});

// PUT /api/projects/:id
router.put('/:id', validateProject, handleValidation, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) { next(err); }
});

// DELETE /api/projects/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
