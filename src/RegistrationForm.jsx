import './App.css'
import image from "./assets/image.png"
import { useNavigate } from 'react-router-dom'

import { useState } from "react";
import { validateField, validateForm } from "./utils/validation";

function ErrorMessage({ message }) {
    if (!message) return null;
    return (
        <spam className="mt-1 text-sm font-xs text-red-600" role="alert">
            {message}
        </spam>
    );
}

function FileUploadField({
    name,
    label,
    accept,
    required = false,
    errors,
    setErrors,
}) {
    const [fileName, setFileName] = useState("");

    const handleFileChange = (e) => {
        e.stopPropagation();

        const file = e.target.files[0];

        if (!file) {
            setFileName("");
            return;
        }

        const formData = new FormData(e.currentTarget.form);
        const error = validateField(name, file, formData);

        if (error) {
            e.target.value = "";
            setFileName("");

            setErrors((prev) => ({
                ...prev,
                [name]: error,
            }));

            return;
        }

        setFileName(file.name);

        setErrors((prev) => {
            const updated = { ...prev };
            delete updated[name];
            return updated;
        });
    };

    const handleRemove = () => {
        const input = document.getElementById(`file-${name}`);

        if (input) {
            input.value = "";
        }

        setFileName("");

        setErrors((prev) => {
            const updated = { ...prev };
            delete updated[name];
            return updated;
        });
    };

    return (
        <div className="w-full">
            <label
                htmlFor={`file-${name}`}
                className="mb-1 block text-sm font-medium text-gray-700"
            >
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>

            <div className="flex flex-wrap items-center gap-3">
                <input
                    id={`file-${name}`}
                    name={name}
                    type="file"
                    accept={accept}
                    required={required}
                    onChange={handleFileChange}
                    className="block w-full min-w-0 flex-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700
                    file:mr-3 file:cursor-pointer file:rounded-l-md file:border-0
                    file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-medium
                    file:text-gray-700 hover:file:bg-gray-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {fileName && (
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="shrink-0 rounded-md border border-gray-300 bg-gray-100 px-3 py-2
                        text-sm font-medium text-gray-700 transition-colors
                        hover:border-red-500 hover:bg-red-500 hover:text-white
                        focus:outline-none focus:ring-2 focus:ring-red-400"
                    >
                        Remove
                    </button>
                )}
            </div>

            {fileName && (
                <p className="mt-1 break-all text-xs text-gray-500">
                    Selected: {fileName}
                </p>
            )}

            <ErrorMessage message={errors[name]} />
        </div>
    );
}

function RegistrationForm() {
    const navigate = useNavigate()
    const [errors, setErrors] = useState({});

    function handleValidationChange(e) {
        const name = e.target.name;
        if (!name) return;

        const formData = new FormData(e.currentTarget);
        const value = formData.get(name);
        const error = validateField(name, value, formData);

        setErrors((previousErrors) => {
            const updatedErrors = { ...previousErrors };
            if (error) {
                updatedErrors[name] = error;
            } else {
                delete updatedErrors[name];
            }
            return updatedErrors;
        });
    }


    async function handleform(e) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        // Step 1: Validate all fields
        const validationErrors = validateForm(formData);
        setErrors(validationErrors);

        // Step 2: Stop submission if validation fails
        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        // Step 3: Send data only when validation passes
        try {
            const response = await fetch(
                "http://localhost:5000/api/students",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result || "Request failed");
            }

            navigate("/submitted");

        } catch (error) {
            console.error("Error:", error);
            alert("Error: " + error.message);
        }
    }

    return (
        <div className="min-h-screen bg-blue-50 text-slate-900">

            <header className="flex h-32 w-full items-center justify-center bg-blue-50 px-4 sm:h-40 rounded-xl">
                <img
                    src={image}
                    alt="College Logo"
                    className="h-full w-full max-w-7xl object-contain"
                />
            </header>

            <main className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:px-8">

                <div className="mb-4 rounded-xl bg-blue-800 px-4 py-4 text-center text-white shadow-sm">
                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                        College Registration Form
                    </h2>
                    <p className="mt-1 text-sm sm:text-base">
                        Fill in the details carefully to complete your registration
                    </p>
                </div>

                <form className="space-y-4" onSubmit={handleform} onChange={handleValidationChange} onReset={() => setErrors({})} noValidate>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
                        <legend className="px-2 font-bold text-blue-900">
                            👤 Personal Details
                        </legend>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Full Name *</label>
                            <input type="text" placeholder="Enter your full name" name='pname' required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.pname} />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Father's Name *</label>
                            <input type="text" placeholder="Enter father's name" name='fname' required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.fname} />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Mother's Name *</label>
                            <input type="text" placeholder="Enter mother's name" name='mname' required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.mname} />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Date of Birth *</label>
                            <input type="date" name='dob' required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.dob} />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Gender *</label>
                            <div className="flex flex-wrap gap-3 text-sm">
                                <label><input type="radio" name="gender" value="Male" required /> Male</label>
                                <label><input type="radio" name="gender" value="Female" /> Female</label>
                                <label><input type="radio" name="gender" value="Other" /> Other</label>
                                <ErrorMessage message={errors.gender} />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Nationality *</label>
                            <input type="text" name='nationality' placeholder="Indian" required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.nationality} />
                        </div>

                        <div>
                            <label htmlFor='category' className="mb-1 block text-sm font-semibold">Category *</label>
                            <select name='category' id='category' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select Category</option>
                                <option value='general'>General</option>
                                <option value='obc' >OBC</option>
                                <option value='sc'>SC</option>
                                <option value='st'>ST</option>
                                <option value='ews'>EWS</option>
                            </select>
                            <ErrorMessage message={errors.category} />
                        </div>

                        <div>
                            <label htmlFor='bloodGroup' className="mb-1 block text-sm font-semibold">Blood Group *</label>
                            <select name='bloodGroup' id='bloodGroup' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select Blood Group</option>
                                <option value='A+'>A+</option>
                                <option value='A-'>A-</option>
                                <option value='B+'>B+</option>
                                <option value='B-'>B-</option>
                                <option value='O+'>O+</option>
                                <option value='O-'>O-</option>
                                <option value='AB+'>AB+</option>
                                <option value='A+'>AB-</option>
                                <option value='Other'>Other</option>
                            </select>
                            <ErrorMessage message={errors.bloodGroup} />
                        </div>

                        <div className="sm:col-span-2">

                            <FileUploadField
                                name="image"
                                label="Profile Photo"
                                accept="image/jpeg,image/png,image/webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                    </fieldset>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50 bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
                        <legend className="px-2 font-bold text-blue-900">📞 Contact Details</legend>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Email Address *</label>
                            <input type="email" name='email' placeholder="Enter your email" required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.email} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Mobile Number *</label>
                            <input type="tel" pattern="[0-9]{10}" maxLength={10} name='orgmobileNo' placeholder="Enter 10 digit mobile number" required
                                className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.orgmobileNo} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Alternate Mobile No.</label>
                            <input type="tel" pattern="[0-9]{10}" maxLength={10} name='altmobileNo' placeholder="Enter alternate 10 digit number"
                                className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.altmobileNo} />
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                            <label className="mb-1 block text-sm font-semibold">Full Address *</label>
                            <textarea rows="2" name='textarea' placeholder="Enter your full address" required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.textarea} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">City *</label>
                            <input type="text" name='city' placeholder="Enter city" required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.city} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">State *</label>
                            <select name='state' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select State</option>
                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                <option value="Assam">Assam</option>
                                <option value="Bihar">Bihar</option>
                                <option value="Chhattisgarh">Chhattisgarh</option>
                                <option value="Goa">Goa</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Haryana">Haryana</option>
                                <option value="Himachal Pradesh">Himachal Pradesh</option>
                                <option value="Jharkhand">Jharkhand</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Kerala">Kerala</option>
                                <option value="Madhya Pradesh">Madhya Pradesh</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Manipur">Manipur</option>
                                <option value="Meghalaya">Meghalaya</option>
                                <option value="Mizoram">Mizoram</option>
                                <option value="Nagaland">Nagaland</option>
                                <option value="Odisha">Odisha</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Rajasthan">Rajasthan</option>
                                <option value="Sikkim">Sikkim</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Telangana">Telangana</option>
                                <option value="Tripura">Tripura</option>
                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                <option value="Uttarakhand">Uttarakhand</option>
                                <option value="West Bengal">West Bengal</option>
                            </select>
                            <ErrorMessage message={errors.state} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">PIN Code *</label>
                            <input type="text" name='pincode' placeholder="Enter PIN code" required className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.pincode} />
                        </div>
                    </fieldset>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
                        <legend className="px-2 font-bold text-blue-900">🎓 Academic Details</legend>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Course *</label>
                            <select name='coursename' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select Course</option>
                                <option value="B.Tech">B.Tech</option><option value="BCA">BCA</option>
                                <option value="MCA">MCA</option><option value="MBA">MBA</option>
                                <option value="M.Tech">M.Tech</option><option value="BBA">BBA</option>
                            </select>
                            <ErrorMessage message={errors.coursename} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Branch *</label>
                            <select name='branch' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select Branch</option>
                                <option value='CSE'>Computer Science Engineering</option>
                                <option value='IT'>Information Technology</option>
                                <option value='EE'>Electronics Engineering</option>
                                <option value='MEe'>Mechanical Engineering</option>
                                <option value='CE'>Civil Engineering</option>
                            </select>
                            <ErrorMessage message={errors.branch} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Admission Year *</label>
                            <select name='adyear' required className="w-full rounded-md border border-slate-300 p-2">
                                <option value="">Select Year</option>
                                <option value={2023}>2023</option>
                                <option value={2024}>2024</option><option value={2025}>2025</option>
                                <option value={2026}>2026</option><option value={2027}>2027</option>
                                <option value={2028}>2028</option>
                                <option value={2029}>2029</option>
                                <option value={2030}>2030</option>
                            </select>
                            <ErrorMessage message={errors.adyear} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">10th Board *</label>
                            <input type="text" name='board10' required placeholder="Enter 10th board" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.board10} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">10th Percentage *</label>
                            <input type="number" name='percetage10' min="0" max="100" step='0.01' required placeholder="Enter percentage" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.percetage10} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">12th Board *</label>
                            <input type="text" name='board12' required placeholder="Enter 12th board" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.board12} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">12th Percentage *</label>
                            <input type="number" name='percetage12' min="0" max="100" step='0.01' required placeholder="Enter percentage" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.percetage12} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Previous College</label>
                            <input type="text" name='cinfo' placeholder="If applicable" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.cinfo} />
                        </div>
                    </fieldset>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50 bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
                        <legend className="px-2 font-bold text-blue-900">👤 Academic Details</legend>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Username *</label>
                            <input type="text" name='uname' required placeholder="Choose a username" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.uname} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Id *</label>
                            <input type="text" inputMode="numeric" pattern="[0-9]{7}" maxLength={7} name='id' max='7' required placeholder="Enter Your Id:23011xx" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.id} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Roll No *</label>
                            <input type="text" inputMode="numeric" pattern="[0-9]{13}" maxLength={13}
                                name='rollNo' placeholder="23013201xxx50"
                                className="w-full rounded-md border border-slate-300 p-2" />

                        </div>
                    </fieldset>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50 bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
                        <legend className="px-2 font-bold text-blue-900">📄 Document Upload</legend>

                        <div>

                            <FileUploadField
                                name="mks10document"
                                label="10th Marksheet"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                        <div>

                            <FileUploadField
                                name="mks12document"
                                label="12th Marksheet"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                        <div>

                            <FileUploadField
                                name="adhdocument"
                                label="Aadhaar / ID Proof"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                        <div>

                            <FileUploadField
                                name="sgndocument"
                                label="Signature"
                                accept="image/jpeg,image/png,image/webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                        <div>
                            <FileUploadField
                                name="tdocument"
                                label="Transfer Certificate (TC)"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                required
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                        <div>

                            <FileUploadField
                                name="cdocument"
                                label="Caste Certificate (Optional)"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                errors={errors}
                                setErrors={setErrors}
                            />
                        </div>
                    </fieldset>

                    <fieldset className="grid grid-cols-1 gap-4 rounded-xl border border-blue-50
                     bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
                        <legend className="px-2 font-bold text-blue-900">ℹ️ Additional Details</legend>

                        <div>
                            <label className="mb-1 block text-sm font-semibold">Guardian Name *</label>
                            <input type="text" name='gname' required placeholder="Enter guardian name"
                                className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.gname} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Guardian Phone *</label>
                            <input type="tel" pattern="[0-9]{10}" maxLength={10} name='gmobileno' required placeholder="Enter guardian 10 digit phone"
                                className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.gmobileno} />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold">Hobbies</label>
                            <input type="text" name='hobbies' placeholder="Enter your hobbies" className="w-full rounded-md border border-slate-300 p-2" />
                            <ErrorMessage message={errors.hobbies} />
                        </div>
                        <div>
                            <label htmlFor='yesno1' id='yesno1' className="mb-1 block text-sm font-semibold">Hostel Required?</label>
                            <label><input type="radio" name="yesno1" value="yes" required /> Yes</label>
                            <label><input type="radio" name="yesno1" value="no" /> No</label>
                            <ErrorMessage message={errors.yesno1} />
                        </div>

                        <div>
                            <label htmlFor='yesno2' id='yesno2' className="mb-1 block text-sm font-semibold">TransportRequired?</label>
                            <label><input type="radio" name="yesno2" value="yes" required /> Yes</label>
                            <label><input type="radio" name="yesno2" value="no" /> No</label>
                            <ErrorMessage message={errors.yesno2} />
                        </div>
                    </fieldset>

                    <div className="rounded-xl border border-blue-50 bg-white p-4">
                        <label className="flex items-start gap-3">
                            <input type="checkbox" name='terms' required className="mt-1 h-5 w-5 accent-blue-600" />
                            <span className="text-sm font-semibold text-blue-950">
                                I hereby declare that all the information provided above is true and correct to the best of my knowledge.
                                <span className="mt-1 block font-normal text-slate-600">
                                    Any incorrect information may lead to cancellation of my registration.
                                </span>
                            </span>
                        </label>
                        <ErrorMessage message={errors.terms} />
                    </div>

                    <div className="flex flex-col items-center justify-between gap-4 py-2 sm:flex-row">
                        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                            <button type="submit" className="rounded-lg bg-blue-600 px-7 py-3 font-bold text-white hover:bg-blue-700">
                                ➤ Submit Registration
                            </button>
                            <button type="reset" className="rounded-lg bg-slate-200 px-7 py-3 font-bold text-slate-900 hover:bg-slate-300">
                                ↻ Reset Form
                            </button>
                        </div>

                    </div>

                </form>
            </main>

            <footer className="mt-6 bg-blue-950 px-4 py-4 text-center text-sm text-white">
                © 2026 GNIOT-132. All rights reserved.
            </footer>
        </div>
    );
}

export default RegistrationForm;



