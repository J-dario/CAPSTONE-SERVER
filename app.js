import express from "express";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";
import "./Backend/mongo.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Capstone App Server is running!");
});

app.use("/api/user", route);

// Export Express app for Vercel
export default app;

// Allow local development
if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}