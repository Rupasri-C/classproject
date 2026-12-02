const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const registerUser = async(req,res)=>{
    try{
        const { name, email, password, age}=req.body

        //if(!name || !email || !password || !age){
            //  return res.status(400).json({
            //    success: false,
            //   message: "Please enter all fields"
            // })
        //}

        const extinguisher =await User.findOne({email})
        console.log(extinguisher)
        if(extinguisher){
            return res.status(409).json({
                success: false,
                message: "User already exists",
                data : email
            })
        }
        // bcrypt
        const hashedpassword=await bcrypt.hash(password,10)
        const data= new User({
            name,
            email,
            password : hashedpassword,
            age
        })


        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })
    }catch(error){
        if(error.message==="validationError"){
            res.status(400).json({
                success: false,
                message: " invalid",
                data: error.message
            })
        }

        if(error.code===11000){
            return res.status(409).json({
                success: false,
                message: "Email already exists",
            })
        }


        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
}

const loginUser = async(req,res)=>{
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                success:false,
                message:"Email not found"
            });
        }

        const validpassword = await bcrypt.compare(
            password, user.password);


        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            });
        }

        const token=jwt.sign(
            {
                id:user._id
            },
                process.env.JWT_SECRET,{
                expiresIn:"1d"
            }
        )
        console.log(token)
        res.status(200).json({
            success:true,
            message:"Login Successful",
            token:token,
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age
            })
        });

    }catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Login Failed"
        });
    }
}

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
            message:"Error fetching users",
            data:error
        })
    }        
}

module.exports = {registerUser , loginUser , getusers}