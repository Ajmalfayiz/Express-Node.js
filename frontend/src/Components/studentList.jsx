import React from "react"


const StudentList = ({ students,handleDelete }) => {
  console.log(students.data)
  return (
    <>
      <h3>Student List</h3>
      <h2>{students.message}</h2>
      <ul>
        {students?.data?.map((student) => { //display if data is present in students

          return (
            <React.Fragment key={student._id}>
              <li>{student.name}</li>
              <li>{student.age}</li>
              <li><button onClick={()=>handleDelete(student._id)}>Delete</button></li>
            </React.Fragment>
          )
        })}

      </ul>
    </>
  )
}

export default StudentList