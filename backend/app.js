
// using CommonJS (require) for DNS Setup
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const cors=require('cors')
const express = require('express')
const connectdb = require('./Config/db')
const studentsRoute= require("./routes/studentsRoute")
require('dotenv').config()
const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())

connectdb()

app.use(express.json())
app.get('/',(req,res)=>{
    res.send('API Calling')
    console.log("API Calling");
    
})

app.use('/students',studentsRoute)
app.listen(PORT, () => {
    console.log(`Server Running Successfully on http://localhost:${PORT}`)

})