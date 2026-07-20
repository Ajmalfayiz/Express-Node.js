const express = require('express')

const app = express()

const PORT = 5000;

app.get('/', (req, res) => {
    res.send("Home Page")
})
app.get('/about', (req, res) => {
    res.send("About Page")
})

app.get('/contact', (req, res) => {
    res.send("Contact Page")
})

app.listen(PORT, () => {
    console.log(`Server Running  on ${PORT}`)
})