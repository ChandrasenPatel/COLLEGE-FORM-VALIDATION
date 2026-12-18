
const requiredFields = {
    pname: "Full name",
    fname: "Father's name",
    mname: "Mother's name",
    dob: "Date of birth",
    gender: "Gender",
    nationality: "Nationality",
    category: "Category",
    bloodGroup: "Blood group",
    image: "Profile photo",

    email: "Email address",
    orgmobileNo: "Mobile number",
    textarea: "Full address",
    city: "City",
    state: "State",
    pincode: "PIN code",

    coursename: "Course",
    branch: "Branch",
    adyear: "Admission year",
    board10: "10th board",
    percetage10: "10th percentage",
    board12: "12th board",
    percetage12: "12th percentage",

    uname: "Username",
    id: "Student ID",
    rollNo: "Roll number",

    mks10document: "10th Marksheet",
    mks12document: "12th Marksheet",
    adhdocument: "Aadhaar / ID Proof",
    sgndocument: "Signature",
    tdocument: "Transfer Certificate",


    gname: "Guardian name",
    gmobileno: "Guardian mobile number",

    yesno1: "Hostel preference",
    yesno2: "Transport preference",
    terms: "Declaration",
};

const nameFields = ["pname", "fname", "mname", "gname"];

const phoneFields = ["orgmobileNo", "altmobileNo", "gmobileno"];

const percentageFields = ["percetage10", "percetage12"];

const documentFields = [
    "mks10document",
    "mks12document",
    "adhdocument",
    "tdocument",
    "cdocument",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const allowedImageTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

function isEmpty(value) {
    if (value === null || value === undefined) {
        return true;
    }

    if (typeof File !== "undefined" && value instanceof File) {
        return value.name === "";
    }

    if (typeof value === "string") {
        return value.trim() === "";
    }

    return false;
}

function validateFile(value, allowedTypes, label) {
    if (isEmpty(value)) {
        return "";
    }

    if (typeof File === "undefined" || !(value instanceof File)) {
        return `${label} is invalid`;
    }

    if (!allowedTypes.includes(value.type)) {
        return `${label} must have an allowed file type`;
    }

    if (value.size > MAX_FILE_SIZE) {
        return `${label} must be 5 MB or smaller`;
    }

    return "";
}

export function validateField(name, value, formData) {
    const label = requiredFields[name] || name;

    // Required fields
    if (isEmpty(value)) {
        return requiredFields[name] ? `${label} is required` : "";
    }

    // Names
    if (nameFields.includes(name)) {
        const pattern = /^[\p{L}][\p{L}\s.'-]*$/u;

        if (!pattern.test(value.trim())) {
            return `${label} can contain letters, spaces, dots, apostrophes and hyphens only`;
        }

        if (value.trim().length < 2 || value.trim().length > 60) {
            return `${label} must be 2–60 characters long`;
        }
    }

    // Username
    if (name === "uname") {
        if (!/^[a-zA-Z0-9_ ]{3,30}$/.test(value.trim())) {
            return "Username must be 3–30 characters using letters, numbers or underscores";
        }
    }

    // Email
    if (name === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
            return "Enter a valid email address";
        }
    }

    // Indian mobile numbers
    if (phoneFields.includes(name)) {
        if (!/^[6-9]\d{9}$/.test(value.trim())) {
            return `${label} must be a valid 10-digit Indian mobile number`;
        }
    }

    // PIN code
    if (name === "pincode") {
        if (!/^[1-9]\d{5}$/.test(value.trim())) {
            return "Enter a valid 6-digit PIN code";
        }
    }

    // Student ID
    if (name === "id") {
        if (!/^\d{7}$/.test(value.trim())) {
            return "Student ID must contain exactly 7 digits";
        }
    }

    // Roll number
    if (name === "rollNo") {
        if (!/^\d{13}$/.test(value.trim())) {
            return "Roll number must contain exactly 13 digits";
        }
    }

    // Percentage: 0–100, decimals allowed
    if (percentageFields.includes(name)) {
        const percentage = Number(value);

        if (
            !Number.isFinite(percentage) ||
            percentage < 0 ||
            percentage > 100
        ) {
            return "Percentage must be between 0 and 100";
        }
    }

    // Date of birth
    if (name === "dob") {
        const date = new Date(`${value}T00:00:00`);
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (Number.isNaN(date.getTime()) || date > today) {
            return "Date of birth cannot be in the future";
        }
    }

    // Admission year: match the JSX dropdown options
    if (name === "adyear") {
        const allowedYears = [
            "2023", "2024", "2025", "2026",
            "2027", "2028", "2029", "2030",
        ];

        if (!allowedYears.includes(value.trim())) {
            return "Select a valid admission year";
        }
    }

    // Profile photo: required, images only
    if (name === "image") {
        return validateFile(value, allowedImageTypes, label);
    }

    // Optional documents: PDF or supported image formats
    if (documentFields.includes(name)) {
        return validateFile(
            value,
            ["application/pdf", ...allowedImageTypes],
            label
        );
    }

    // Signature: optional, images only
    if (name === "sgndocument") {
        return validateFile(value, allowedImageTypes, label);
    }

    return "";
}

export function validateForm(formData) {
    const newErrors = {};

    // Check all required fields, including radio groups and checkbox
    for (const [name, label] of Object.entries(requiredFields)) {
        const value = formData.get(name);

        if (isEmpty(value)) {
            newErrors[name] = `${label} is required`;
        }
    }

    // Validate formats and files
    for (const [name, value] of formData.entries()) {
        const error = validateField(name, value, formData);

        if (error) {
            newErrors[name] = error;
        }
    }

    return newErrors;
}
