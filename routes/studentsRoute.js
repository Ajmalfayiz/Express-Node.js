const express = require('express')
const { getAllStudents, createStudent, getStudentById } = require('../Controllers/studentsControllers')
const router = express.Router()

router.get('/',getAllStudents)
router.post('/',createStudent)
router.get('/:id',getStudentById)

module.exports = router