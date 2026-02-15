const mongoose=require("mongoose")


const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"This name is already exists"],
        required:[true,"User name is required"]
    },
    email:{
        type:String,
        unique:[true,"This email is already is exists."],
        required:[true,"Email is required"]
    },
   password:{
    type:String,
    unique:[true,"password is required"]
   },
   bio:String,
   profileImage:{
    type:String,
    default:"https://ik.imagekit.io/yyrzxgshi/default%20userImage.jpg"
   }
})


const userModel=mongoose.model("users",userSchema)

module.exports=userModel