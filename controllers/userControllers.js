//controllers are used to write logic

const { message } = require('hawk/lib/client')
const users=require('../models/userModel')

const getAllUsers=(req,res)=>{
    res.status(200).json(users)
}

//GET Users by Id

const getUserById=(req,res)=>{
    const userId=Number(req.params.id)

    const user=users.find((user)=>user.id === userId)
    console.log(user)

    if(!user){
        return res.status(404).json({
            message:'User Not Found'
        });
    }
    res.status(200).json(user)
}

module.exports={
    getAllUsers,
    getUserById,
}