const express = require('express')

const app = express()

const PORT = 5001;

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

//get All users

app.get('/users', (req, res) => {
   res.json(users)
})
//To get users by Id (GET Request)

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

app.listen(PORT, () => {
   console.log(`Server Running  on ${PORT}`)
})