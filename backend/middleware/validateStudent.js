export default function validateStudent(req, res, next) {
    const body = req.body;
    const errors = {};

    const requiredFields = [
        "pname",
        "fname",
        "mname",
        "dob",
        "gender",
        "nationality",
        "category",
        "bloodGroup",
        "email",
        "orgmobileNo",
        "textarea",
        "city",
        "state",
        "pincode",
        "coursename",
        "branch",
        "adyear",
        "board10",
        "percetage10",
        "board12",
        "percetage12",
        "uname",
        "id",
        "gname",
        "gmobileno",
        "yesno1",
        "yesno2"
    ];

    const requiredFiles = [
        "image",
        "mks10document",
        "mks12document",
        "adhdocument",
        "sgndocument",
        "tdocument"
    ];

    // Required text fields
    for (const name of requiredFields) {
        if (
            body[name] === undefined ||
            String(body[name]).trim() === ""
        ) {
            errors[name] = `${name} is required`;
        }
    }

    // Required uploaded files
    for (const name of requiredFiles) {
        if (!req.files?.[name]?.[0]) {
            errors[name] = `${name} is required`;
        }
    }

    // Email validation
    if (
        body.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email.trim())
    ) {
        errors.email = "Enter a valid email address";
    }

    // Indian mobile number validation
    for (const name of ["orgmobileNo", "altmobileNo", "gmobileno"]) {
        const value = body[name]?.trim();

        if (value && !/^[6-9]\d{9}$/.test(value)) {
            errors[name] = "Enter a valid 10-digit mobile number";
        }
    }

    // PIN code validation
    if (body.pincode && !/^[1-9]\d{5}$/.test(body.pincode.trim())) {
        errors.pincode = "Enter a valid 6-digit PIN code";
    }

    // Student ID validation
    if (body.id && !/^\d{7}$/.test(body.id.trim())) {
        errors.id = "Student ID must contain exactly 7 digits";
    }

    // Percentage validation
    for (const name of ["percetage10", "percetage12"]) {
        if (body[name] !== undefined && body[name].trim() !== "") {
            const value = Number(body[name]);

            if (!Number.isFinite(value) || value < 0 || value > 100) {
                errors[name] = "Percentage must be between 0 and 100";
            }
        }
    }

    // Admission year validation
    const allowedYears = [
        "2023", "2024", "2025", "2026",
        "2027", "2028", "2029", "2030"
    ];

    if (body.adyear && !allowedYears.includes(body.adyear)) {
        errors.adyear = "Select a valid admission year";
    }

    // Declaration checkbox validation
    if (body.terms !== "on" && body.terms !== "true") {
        errors.terms = "Declaration is required";
    }

    // Stop request if errors exist
    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            message: "Please correct the submitted data",
            errors
        });
    }

    // Convert values to expected types
    body.studentId = body.id.trim();
    body.adyear = Number(body.adyear);
    body.percetage10 = Number(body.percetage10);
    body.percetage12 = Number(body.percetage12);
    body.terms = true;

    if (body.rollNo?.trim() === "") {
        delete body.rollNo;
    }

    next();
}