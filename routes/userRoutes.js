//used to view

const express = require('express')
const router = express.Router()

const users = require('../models/userModel')
const { getAllUsers } = require('../controllers/usereControllers')

//GET All Users
router.get('/', getAllUsers)

//GEt User by id
router.get('/:id',getAllUsers)

module.exports = router