const express = require('express')
const router = express.Router()

let users1 = [
    {
        "name": "Hana Fathima",
        "age": 10
    }
]

router.get('/', (req, res) => {
    res.status(200).json(users1)
})

module.exports = router