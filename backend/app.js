import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://client-1786-ten.vercel.app",
    "https://client-13ub-five.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use("/api/ai", aiRouter);
app.use("/api/students", studentRouter);

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

app.use(errorHandler);

export default app;