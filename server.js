const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const STUDENT_FILE = './data/students.json';

// Helper to read students
function readStudents() {
    if (!fs.existsSync(STUDENT_FILE)) return [];
    const data = fs.readFileSync(STUDENT_FILE);
    return JSON.parse(data);
}

// Helper to write students
function writeStudents(students) {
    fs.writeFileSync(STUDENT_FILE, JSON.stringify(students, null, 2));
}

// GET all students
app.get('/api/students', (req, res) => {
    try {
        const students = readStudents();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: 'Unable to read student data' });
    }
});

// POST new student
app.post('/api/students', (req, res) => {
    const { name, age, course, year, status } = req.body;
    if (!name || !course || !year || !age || isNaN(age) || age <= 0) {
        return res.status(400).json({ error: 'Invalid input' });
    }

    const students = readStudents();
    const newStudent = {
        id: Date.now(),
        name,
        age,
        course,
        year,
        status: status || 'active'
    };
    students.push(newStudent);
    writeStudents(students);
    res.status(201).json(newStudent);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
