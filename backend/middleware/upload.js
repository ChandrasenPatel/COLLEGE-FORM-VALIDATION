import multer from "multer";
import fs from "node:fs";
import path from "node:path";

const uploadDir = path.join(process.cwd(), "uploads");

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();

        const uniqueName =
            `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;

        cb(null, uniqueName);
    }
});

const allowedImages = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const allowedDocuments = [
    ...allowedImages,
    "application/pdf"
];

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 7
    },

    fileFilter: (req, file, cb) => {
        const allowedTypes =
            file.fieldname === "image" ||
                file.fieldname === "sgndocument"
                ? allowedImages
                : allowedDocuments;

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error(`Invalid file type for ${file.fieldname}`)
            );
        }

        cb(null, true);
    }
});

export default upload;