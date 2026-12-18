
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
    {
        path: { type: String, required: true },
        originalName: { type: String, required: true },
        mimeType: { type: String, required: true },
        size: { type: Number, required: true }
    },
    { _id: false }
);

const studentSchema = new mongoose.Schema(
    {
        // Personal details
        pname: { type: String, required: true, trim: true },
        fname: { type: String, required: true, trim: true },
        mname: { type: String, required: true, trim: true },
        dob: { type: Date, required: true },
        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female", "Other"]
        },
        nationality: { type: String, required: true, trim: true },
        category: {
            type: String,
            required: true,
            enum: ["general", "obc", "sc", "st", "ews"]
        },
        bloodGroup: {
            type: String,
            required: true,
            enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-", "Other"]
        },
        image: { type: fileSchema, required: true },

        // Contact details
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            unique: true
        },
        orgmobileNo: { type: String, required: true },
        altmobileNo: { type: String, default: "" },
        textarea: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true },

        // Academic details
        coursename: { type: String, required: true },
        branch: { type: String, required: true },
        adyear: { type: Number, required: true, min: 2023, max: 2030 },
        board10: { type: String, required: true, trim: true },
        percetage10: { type: Number, required: true, min: 0, max: 100 },
        board12: { type: String, required: true, trim: true },
        percetage12: { type: Number, required: true, min: 0, max: 100 },
        cinfo: { type: String, default: "" },

        // Student identification
        uname: { type: String, required: true, trim: true },
        studentId: { type: String, required: true, unique: true },
        rollNo: { type: String, default: "" },

        // Documents
        mks10document: { type: fileSchema, required: true },
        mks12document: { type: fileSchema, required: true },
        adhdocument: { type: fileSchema, required: true },
        sgndocument: { type: fileSchema, required: true },
        tdocument: { type: fileSchema, required: true },
        cdocument: { type: fileSchema, default: null },

        // Guardian and additional details
        gname: { type: String, required: true, trim: true },
        gmobileno: { type: String, required: true },
        hobbies: { type: String, default: "" },
        yesno1: { type: String, required: true, enum: ["yes", "no"] },
        yesno2: { type: String, required: true, enum: ["yes", "no"] },
        terms: { type: Boolean, required: true, validate: value => value === true }
    },
    { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
