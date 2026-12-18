import express from "express";
import upload from "../middleware/upload.js";
import validateStudent from "../middleware/validateStudent.js";
import { registerStudent } from "../controllers/studentController.js";

const router = express.Router();

// Registration form ke files
const uploadFields = upload.fields([
    { name: "image", maxCount: 1 },
    { name: "mks10document", maxCount: 1 },
    { name: "mks12document", maxCount: 1 },
    { name: "adhdocument", maxCount: 1 },
    { name: "sgndocument", maxCount: 1 },
    { name: "tdocument", maxCount: 1 },
    { name: "cdocument", maxCount: 1 }
]);

// Student registration route
router.post(
    "/",
    uploadFields,
    validateStudent,
    registerStudent
);

export default router;