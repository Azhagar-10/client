
import dotenv from "dotenv"
dotenv.config()

import app from "./app.js"
import connectDB from "./config/db.js"

import { createServer } from "node:http"
import { Server } from "socket.io"

import socketAuth from "./middleware/socketAuth.js"

const PORT = process.env.PORT || 5000

// Create HTTP server
const server = createServer(app)

// Socket.IO CORS configuration
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174",
            "https://client-13ub-five.vercel.app"
        ],
        credentials: true,
        methods: ["GET", "POST"]
    }
})

// Socket authentication
io.use(socketAuth)

// Socket connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id)

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id)
    })

})

// Start backend
async function startServer() {

    try {

        await connectDB()

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`)
        })

    } catch (error) {

        console.error("Backend startup failed:", error)

        process.exit(1)
    }
}

startServer()
