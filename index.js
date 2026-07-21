const express = require('express')

const app = express();

const PORT = 5000;

app.get('/', (req, res) => {
   return res.send('API Calling...')
})

app.listen(PORT, () => {
   console.log(`Server Running on ${PORT}`)
})