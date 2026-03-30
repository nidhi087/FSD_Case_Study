const express = require('express');
const { enrollCourse, getMyEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .post(protect, enrollCourse);

router.route('/me')
    .get(protect, getMyEnrollments);

module.exports = router;
