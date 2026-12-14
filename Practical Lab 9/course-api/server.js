const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());
app.use('/courses', courseRouter);

mongoose.connect('mongodb://127.0.0.1:27017/course-api')
    .then(() => {
        console.log('MongoDB connected');
        app.listen(3000, () => console.log('Server running on port 3000'));
    })
    .catch(err => console.error(err));


// tests
// Base URL => http://localhost:3000/courses

// Body of post:
// {
//   "title": "Node.js for Beginners",
//   "description": "Learn Express and MongoDB",
//   "instructorName": "Ahmed Ali",
//   "price": 299,
//   "category": "Web Development"
// }

// Body again:
// {
//   "title": "UI/UX Basics",
//   "description": "Learn the fundamentals of design",
//   "instructorName": "Sara Mohamed",
//   "price": 199,
//   "category": "Design"
// }

// put body
// {
//   "price": 249,
//   "enrolledStudents": 15
// }