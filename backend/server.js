const express = require("express")
const cors=require("cors")
const dotenv=require("dotenv")

dotenv.config()
const connectDB=require("./config/db")

connectDB();

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter=require("./middleware/ratelimitmiddleware")

const app=express()

const allowedOrigins=[
   "http://localhost:5174",
   "https://classproject-e1t9.vercel.app"
]

const corsOptions={
    origin : function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedOrigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by cors"))
        }
    },
    METHODS:["GET","PUT","POST","PATCH","DELETE"],
    allowedHeader:["Content-type","Authorization"]

}



app.use(cors())
app.use(express.json())

app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errormiddleware)


console.log("User routes connected");
app.listen(5001,()=>{
    console.log("Server is running on 5001");
    console.log("success!");
})