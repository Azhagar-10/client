
import express from "express"

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    getProfile
} from "../controller/studentController.js"

import validateSchema from "../middleware/validateSchema.js"
import upload from "../middleware/upload.js"
import authMiddleware from "../middleware/authMiddleware.js"
import roleMiddleware from "../middleware/roleMiddleware.js"

const router = express.Router()

// Get all students
router.get("/", getStudents)

// Add student
router.post("/", addStudent)

// Register student
router.post("/register", registerStudent)

// Login student
router.post("/login", loginStudent)

// Get student by ID
router.get("/:id", getStudent)

// Update student
router.put("/:id", updateStudent)

// Delete student
router.delete("/:id", deleteStudent)

// Profile route (enable if required)
// router.get("/profile", authMiddleware, getProfile)

// Protected routes (enable if required)
// router.post("/", authMiddleware, roleMiddleware("admin"), addStudent)
// router.get("/", authMiddleware, roleMiddleware("admin", "student"), getStudents)
// router.put("/:id", authMiddleware, roleMiddleware("admin"), updateStudent)
// router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudent)

export default router
