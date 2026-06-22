const router  = require('express').Router();
const Profile  = require('../models/Profile');

// GET /api/profile
router.get('/', async (req, res, next) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (err) { next(err); }
});

// PUT /api/profile  – upsert the single profile document
router.put('/', async (req, res, next) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {}, req.body, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(profile);
  } catch (err) { next(err); }
});

// POST /api/profile/seed  – seed demo profile
router.post('/seed/demo', async (req, res, next) => {
  try {
    await Profile.deleteMany({});
    const demo = {
      name:      'Balaji Devakumar',
      title:     'Full-Stack Developer',
      bio:       'I\'m a Full-Stack Developer based in Chennai with 1 year of hands-on experience in frontend development using Angular, HTML, CSS, JavaScript, and Bootstrap. I enjoy building clean, responsive, and user-friendly web applications and am expanding my skills across the full stack with Node.js, Express.js, and MongoDB.',
      email:     'balaji.d1879@gmail.com',
      location:  'Chennai, India',
      github:    'https://github.com/balaji50',
      linkedin:  '',
      twitter:   '',
      skills: [
        { name: 'HTML5',       level: 92, category: 'Frontend' },
        { name: 'CSS3',        level: 88, category: 'Frontend' },
        { name: 'JavaScript',  level: 85, category: 'Frontend' },
        { name: 'Angular',     level: 88, category: 'Frontend' },
        { name: 'Bootstrap',   level: 90, category: 'Frontend' },
        { name: 'Node.js',     level: 72, category: 'Backend'  },
        { name: 'Express.js',  level: 70, category: 'Backend'  },
        { name: 'MongoDB',     level: 68, category: 'Backend'  },
        { name: 'Git & GitHub', level: 80, category: 'Tools'   },
        { name: 'REST APIs',   level: 78, category: 'Tools'    },
        { name: 'AI Tools',   level: 80, category: 'Tools'    }
      ],
      experience: [
        {
          company:    'SightSpectrum',
          role:       'Software Developer',
          period:     '2024 – Present',
          description:'Working on Oregon Youth Authority – JJIS, a statewide Juvenile Justice Information System for case tracking, data management, and compliance reporting.',
          current:    true
        },
        {
          company:    'CircularEdge',
          role:       'UI Developer',
          period:     '2023 – 2024',
          description:'Worked on AtomIQ product, handling frontend integration and bug fixing using Angular and Bootstrap across multiple modules.'
        }
      ],
      education: [
        { institution: 'Anna University', degree: 'B.E. Computer Science & Engineering', year: '2023' }
      ]
    };
    const profile = await new Profile(demo).save();
    res.status(201).json(profile);
  } catch (err) { next(err); }
});

module.exports = router;
