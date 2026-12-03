const User = require("../models/user")

const getusers= async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Users fetched successfully",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"not found",
        })
    }        
}

const getuserbyid = async(req,res)=>{
    try{
        console.log(req.user.id)
        const userdata=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"User fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Not found",
            data:error
        })
    }        
}

module.exports = { getusers, getuserbyid}