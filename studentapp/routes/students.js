// API Endpoints to Build
// Method Route Action
// GET /api/students Fetch all students
// POST /api/students Add a new student
// GET /api/students/:id Get one student by ID
// PUT /api/students/:id Update student details
// DELETE /api/students/:id Delete a student

const express = require('express');
const router = express.Router();
const Student = require('../models/student');

router.get('/', async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const student = new Student({
        name: req.body.name,
        rollNumber: req.body.rollNumber,
        branch: req.body.branch,
        marks: req.body.marks
    });

    try {
        const newStudent = await student.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/:id', getStudent, (req, res) => {
    res.json(res.student);
});

router.put('/:id', getStudent, async (req, res) => {
    if (req.body.name != null) {
        res.student.name = req.body.name;
    }
    if (req.body.rollNumber != null) {
        res.student.rollNumber = req.body.rollNumber;
    }
    if (req.body.branch != null) {
        res.student.branch = req.body.branch;
    }
    if (req.body.marks != null) {
        res.student.marks = req.body.marks;
    }

    try {
        const updatedStudent = await res.student.save();
        res.json(updatedStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', getStudent, async (req, res) => {
    try {
        await res.student.remove();
        res.json({ message: 'Deleted Student' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

async function getStudent(req, res, next) {
    let student;
    try {
        student = await Student.findById(req.params.id);
        if (student == null) {
            return res.status(404).json({ message: 'Student not found' });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }

    res.student = student;
    next();
}

module.exports = router;


