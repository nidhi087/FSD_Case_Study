const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @desc    Enroll in a course
// @route   POST /api/enrollments
// @access  Private
exports.enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const studentId = req.user._id;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Create enrollment
        const enrollment = await Enrollment.create({
            studentId,
            courseId
        });

        res.status(201).json(enrollment);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get user's enrollments
// @route   GET /api/enrollments/me
// @access  Private
exports.getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ studentId: req.user._id })
            .populate('courseId', 'title instructor duration');
        
        res.status(200).json(enrollments);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
