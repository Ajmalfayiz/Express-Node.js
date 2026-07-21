const express = require('express')
const userRoutes = require('./routes/userRoutes')

require('dotenv').config()

const app = express();

const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
   return res.send('API Calling...')
})


// app.get('/users', (req, res) => {
//    return res.status(200).json({
//       message: 'User List....'
//    })
// })


//Router
app.use('/users', userRoutes)

app.listen(PORT, () => {
   console.log(`Server Running on ${PORT}`)
})