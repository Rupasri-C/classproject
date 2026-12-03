const express = require("express")
const cors=require("cors")
const dotenv=require("dotenv")
const errormiddleware1=require("./middleware/errorhandlingmiddleware")

dotenv.config()

const connectDB=require("./config/db")

connectDB();

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")

const app=express()

app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errormiddleware)

console.log("User routes connected");
app.listen(5001,()=>{
    console.log("server is running on 5001");
    console.log("success!");
})