const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

const allowedOrigins = [
    "http://localhost:5174",
    "https://classproject-2wdt.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware);

app.get("/", (req, res) => {
    res.send("Backend is running successfully");
});

connectDB();

console.log("User routes connected");

if (!process.env.VERCEL) {
    app.listen(process.env.PORT || 5001, () => {
        console.log("Server is running");
    });
}

module.exports = app;