s list collection tracking creative models there will be three equal to must have a value there are thoseconst mongoose=require("mongoose")

const studentsSchema=new mongoose.Schema({
    name:String,
    age:Number
})

module.exports=mongoose.model("Student",studentsSchema)