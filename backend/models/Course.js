const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a course title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    instructor: {
        type: String,
        required: [true, 'Please add an instructor name']
    },
    duration: {
        type: String, // e.g. "10 weeks"
        required: [true, 'Please add course duration']
    },
    capacity: {
        type: Number,
        required: [true, 'Please add course capacity'],
        min: [1, 'Capacity must be at least 1']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);
