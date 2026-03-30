const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./backend/models/Course'); // Fixed path

dotenv.config(); // Reads from .env in same folder

const courses = [
    {
        title: 'Introduction to Computer Science',
        description: 'Learn the fundamentals of programming and algorithms.',
        instructor: 'Dr. Alan Turing',
        duration: '12 weeks',
        capacity: 100
    },
    {
        title: 'Web Development Bootcamp',
        description: 'Full stack development with HTML, CSS, JS, Node, and React.',
        instructor: 'Sarah Drasner',
        duration: '8 weeks',
        capacity: 50
    },
    {
        title: 'Machine Learning Basics',
        description: 'Practical introduction to ML models and data science.',
        instructor: 'Andrew Ng',
        duration: '10 weeks',
        capacity: 80
    }
];

const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        await Course.deleteMany();
        await Course.insertMany(courses);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
