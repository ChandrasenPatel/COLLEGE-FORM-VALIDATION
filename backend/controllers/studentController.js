import path from "node:path";
import Student from "../models/Student.js";

function getFileInfo(file) {
    if (!file) return null;

    return {
        path: path.relative(process.cwd(), file.path)
            .split(path.sep)
            .join("/"),
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size
    };
}

export const registerStudent = async (req, res) => {
    try {
        const files = req.files;

        const studentData = {
            ...req.body,

            // Uploaded files ki details
            image: getFileInfo(files.image?.[0]),
            mks10document: getFileInfo(files.mks10document?.[0]),
            mks12document: getFileInfo(files.mks12document?.[0]),
            adhdocument: getFileInfo(files.adhdocument?.[0]),
            sgndocument: getFileInfo(files.sgndocument?.[0]),
            tdocument: getFileInfo(files.tdocument?.[0]),
            cdocument: getFileInfo(files.cdocument?.[0])
        };

        // Frontend field "id" ko database mein store nahi karna
        // validateStudent middleware ise studentId mein map karta hai.
        delete studentData.id;

        // MongoDB mein student save karo
        const student = await Student.create(studentData);

        return res.status(201).json({
            success: true,
            message: "Student registration successful!",
            studentId: student.studentId
        });
    } catch (error) {
        // Duplicate email, student ID or Roll No
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0];

            const fieldNames = {
                email: "email",
                studentId: "id",
                rollNo: "rollNo"
            };

            const messages = {
                email: "This email is already registered.",
                studentId: "This Student ID already exists.",
                rollNo: "This Roll Number already exists."
            };

            return res.status(409).json({
                success: false,
                field: fieldNames[field] || field,
                message: messages[field] || "This value already exists."
            });
        }
    }
};