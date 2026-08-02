const Student = require("../models/studentModel")


const getAllStudents = async (req, res) => {
    try {
        const student = await Student.find()

        res.status(200).json({
            message: "Students Listing...",
            data: student
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

}
//Get Student By Id

const getStudentById = async (req, res) => {

    try {
        const student = await Student.findById(req.params.id)

        if (!student) {
            return res.status(500).json({
                message: "Student Not Found "
            })
        }
        res.status(200).json({
            message: "Successfully fetched",
            data: student
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

//Create Student

// const createStudent = (req, res) => {
//     const { name, age } = req.body

//     const student = Student.create(req.body)

//     res.status(201).json(
//         {
//             message: "Successfully Created new Student"
//         }
//     )
// }

const createStudent = async (req, res) => {

    try {
        const student = await Student.create(req.body)
        res.status(201).json({
            message: "Successfully Created",
            data: student
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
module.exports = {
    getAllStudents,
    createStudent,
    getStudentById
} 