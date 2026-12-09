

import express from "express";
import dotenv from "dotenv";
import route from "./Backend/routes/userRoute.js";
import { connectDB } from "./Backend/mongo.js";


dotenv.config();


const app = express();


app.use(express.json());


app.get("/", (req, res) => {
    res.send("Capstone App Server is running!");
});


// Connect to MongoDB before processing API requests
app.use("/api/user", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection error:", error);


        res.status(503).json({
            message: "Database connection unavailable."
        });
    }
});


// User API routes
app.use("/api/user", route);


// Export Express app for Vercel
export default app;


// Local development only
if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 3000;


    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}





