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

const updateuserprofile=async(req,res,next)=>{
    try{
        const{id,name,email,age}=req.body;

        const update={}
        if(id===undefined){
            return res.status(400).json({
                success:false,
                message:"Id is required"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"Please provide data to update"
            })
        }

        console.log(update)
        const updateduser=await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }).select("-password");
        res.status(200).json({
            success:true,
            message:"User updated successfully",
            data:updateduser
        })
    }catch(error){
        next(error)
    }
}
module.exports = { getusers, getuserbyid, updateuserprofile}