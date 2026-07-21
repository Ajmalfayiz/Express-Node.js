const express = require('express')

const app = express()

const PORT = 5001;

app.use(express.json())

let users = [
   {
      "id": 1,
      "name": "Ajmal",
      "age": 25
   },
   {
      "id": 2,
      "name": "Arun",
      "age": 26
   }
]
//Get all user(GET Request)
app.get('/users', (req, res) => {
   res.json(users)
})

//(GET Request)
app.get('/users/:id', (req, res) => {
   const user_id = Number(req.params.id)
   const user = users.find((user) => user.id === user_id)
   console.log(user, 'user')

   if (!user) {
      return res.status(404).json({
         message: 'User Not Found'
      })
   }
   res.json(user)
})

//Create User (POST Request)

app.post('/users/', (req, res) => {

   console.log(req.body)

   const { name, age } = req.body

   if (!name || !age) {
      return res.status(400).json({
         message: 'Name and Age are required'
      })
   }
   const newUser = {
      "id": users.length + 1,
      name,
      age
   }
   users.push(newUser)
   console.log(req.body)

   res.status(201).json({
      message: 'User Created Successfully'
   })
})

//Update User (PUT Request)

app.put('/users/:id', (req, res) => {
   const user_id = Number(req.params.id)
   const { name, age } = req.body

   const user = users.find(user => user.id === user_id)

   if (!user) {
      return res.status(404).json({
         message: 'User Not Found'
      })

   }
   console.log(user)

   user.name = name,
      user.age = age


   res.status(200).json({
      message: 'User Updated Successfully'
   })
})

//Delete User (DELETE Request)

app.delete('/users/:id', (req, res) => {
   const user_id = Number(req.params.id)
   const index = users.findIndex(user => user.id === user_id)

   if (index === -1) {
      return res.status(404).json({
         message: 'User Not Found'
      })
   }
   users.splice(index, 1)

   res.status(200).json({
      message: 'User Deleted Successfully'
   })
   console.log(index)
})

app.listen(PORT, () => {
   console.log(`Server Running  on ${PORT}`)
})