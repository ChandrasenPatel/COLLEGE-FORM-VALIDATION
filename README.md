# College Student Registration Form

A full-stack College Student Registration Form built using React.js, Node.js, Express.js, and MongoDB. The application collects student personal, contact, academic, and guardian information, with document and image uploads and form validation.

## 🚀 Features

- Student registration form with personal and academic details
- Client-side and server-side form validation
- Image and document uploads using Multer
- File type and file size validation
- Duplicate Email and Student ID detection
- Roll Number duplicate checking (when configured in the database)
- MongoDB integration for storing student registration data
- REST API using Node.js and Express.js
- Organized backend architecture using routes, controllers, models, and middleware
- Required and optional field validation

## 🛠️ Tech Stack

**Frontend**
- React.js
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- dotenv
- CORS

## 📁 Project Structure

```text
FORMVALIDATION/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   │   └── studentController.js
│   ├── middleware/
│   │   ├── upload.js
│   │   └── validateStudent.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd FORMVALIDATION
```

Replace `YOUR_REPOSITORY_URL` with your GitHub repository URL.

### 2. Set Up the Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Set Up the Backend

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/college_registration
```

Make sure MongoDB is running locally, or provide a valid MongoDB Atlas connection string.

**Security:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the Backend

```bash
npm start
```

If your `package.json` does not have a `start` script, you can run:

```bash
node server.js
```

## 🔗 API Endpoint

**Student Registration**

- **Method:** `POST`
- **Endpoint:** `/api/students`
- **Content-Type:** `multipart/form-data`

The API accepts student details and supported document/image uploads.

### Example Success Response

```json
{
  "success": true,
  "message": "Student registration successful!",
  "studentId": "1234567"
}
```

## 📄 File Uploads

- Images and documents are processed using Multer.
- Maximum file size: 5 MB per file.
- Uploaded files are stored in the backend's local `uploads/` directory.
- File metadata and paths are stored in MongoDB.

For production, use secure file storage and restrict access to sensitive student documents.

## 🔐 Security

- Environment variables are excluded from version control.
- File types and file sizes are validated.
- Server-side validation helps prevent invalid submissions.
- Sensitive student documents should only be accessible to authorized users.

## 🔮 Future Improvements

- Student login and authentication
- Admin dashboard for managing registrations
- Secure document viewing and downloading
- Registration status tracking
- Cloud-based file storage
- Deployment for public access

## 👨‍💻 Author

**Chandrasen Patel**

B.Tech Computer Science and Engineering Student

GitHub: [ChandrasenPatel](https://github.com/ChandrasenPatel)

---

*Developed as a full-stack web development project for college student registration and document management.*

