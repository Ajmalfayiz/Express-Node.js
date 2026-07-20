const express = require('express')

const app = express()

const PORT = 5001;

app.use(express.json())

let users = [
   {
      "id": 1,
      "Name": "Ajmal",
      "Age": 25
   },
   {
      "id": 2,
      "Name": "Arun",
      "Age": 26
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

app.listen(PORT, () => {
   console.log(`Server Running  on ${PORT}`)
})