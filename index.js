const express = require('express')

const app = express()

const PORT = 5001;

app.get('/users', (req, res) => {

   res.json(
      [
         {
            "Name": "Ajmal",
            "Age": 25
         },
         {
            "Name": "Arun",
            "Age": 26
         }
      ]
   )
})

app.listen(PORT, () => {
   console.log(`Server Running  on ${PORT}`)
})