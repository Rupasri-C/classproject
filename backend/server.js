const express = require("express")
const cors=require("cors")
const dotenv=require("dotenv")

dotenv.config()

const connectDB=require("./config/db")

connectDB();

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")

const app=express()

app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

console.log("User routes connected");
app.listen(5001,()=>{
    console.log("server is running on 5001");
    console.log("success!");
})