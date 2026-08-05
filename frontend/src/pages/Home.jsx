import StudentForm from "../Components/studentForm"
import StudentList from "../Components/studentList"
import { createStudent, deleteStudent, getStudents } from "../../services/studentService"
import { useState } from "react"
import { useEffect } from "react"

const Home = () => {

    const [students, setStudents] = useState([])
    const getAllStudents = async () => {
        try {
            const result = await getStudents()
            setStudents(result.data)
        } catch (error) {
            console.log(error);

        }
    }

    //create student

    const handleSave = async (student) => {
        try {
            await createStudent(student)

        } catch (error) {
            console.log(error);

        }

    }

    //Delete Student

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id)
            getAllStudents()
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getAllStudents()
    }, [])

    // console.log(students);

    return (
        <>
            <StudentForm handleSave={handleSave} />
            <StudentList students={students} handleDelete={handleDelete} />
        </>
    )
}

export default Home