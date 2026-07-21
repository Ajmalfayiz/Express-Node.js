const express = require('express')
const router = express.Router()

const users = require('../models/userModel')

// let users1 = [
//     {
//         "id": 1,
//         "name": "Hana Fathima",
//         "age": 13
//     },
//     {
//         "id": 2,
//         "name": "Ziyana",
//         'age': 8
//     }
// ]

router.get('/', (req, res) => {
    res.status(200).json(users)
})

module.exports = router