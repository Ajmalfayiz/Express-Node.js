

const getAllStudents = (req, res) => {
    res.status(200).json({
        message: "Students Listing..."
    })
}

//Create Student

const createStudent = (req, res) => {
    res.status(201).json(
        {
            message: "Successfully Created new Student"
        }
    )
}
module.exports = {
    getAllStudents,
    createStudent
} 