JobConnect – Job & Internship Portal

A full-stack Job and Internship Portal built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

JobConnect connects job seekers with recruiters through a platform where users can explore job opportunities, apply for jobs, manage applications, and manage recruitment activities.

🚀 Features

👨‍💻 Job Seeker

- User Registration and Login
- Email OTP Verification
- Forgot Password and Password Reset
- Browse and Search Jobs
- Filter Jobs by Location, Category, Job Type, and Experience
- View Job Details
- Apply for Jobs
- Upload Resume
- Track Application Status
- Manage User Profile

🏢 Recruiter

- Recruiter Registration and Login
- Create and Manage Company Profile
- Post New Job Opportunities
- Edit and Delete Job Listings
- View Job Applicants
- Review Applicant Resumes
- Update Application Status
- Manage Recruiter Profile

🛡️ Admin

- Admin Dashboard
- Manage Users
- Manage Recruiters
- Manage Companies
- Manage Jobs
- Manage Applications
- Analytics Dashboard

🔐 Security

- JWT Authentication
- Role-Based Authorization
- Protected Routes
- Password Hashing using bcrypt
- Email OTP Verification
- Password Reset with OTP
- API Rate Limiting
- HTTP Security Headers using Helmet

🛠️ Technologies Used

Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- Recharts
- jsPDF
- XLSX

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Nodemailer
- Cloudinary
- Multer
- Express Rate Limit
- Helmet

Development Tools

- Visual Studio Code
- Postman
- MongoDB Atlas
- Git & GitHub

📁 Project Structure

JobConnect/
│
├── frontend/
│ ├── public/
│ ├── src/
│ └── package.json
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── scripts/
│ ├── utils/
│ ├── server.js
│ └── package.json
│
├── .gitignore
└── README.md

⚙️ Installation & Setup

Prerequisites

- Node.js
- npm
- MongoDB Atlas Account
- Git

1.  Clone the Repository

git clone (https://github.com/santhoshr2/JobConnect.git)

cd JobConnect

2.  Backend Setup

cd backend

npm install

Create a `.env` file inside the backend folder and configure the required environment variables.

Required configuration includes:

- PORT
- MONGO_URI
- CLIENT_URL
- JWT_SECRET
- Email credentials
- Cloudinary credentials

Start the backend using the script configured in `backend/package.json`.

3.  Frontend Setup

Open another terminal:

cd frontend

npm install

Start the frontend using:

npm run dev

4.  Open the Application

Frontend:

http://localhost:5173

Backend:

http://localhost:5000

👥 User Roles

| Role       | Access                                                      |
| ---------- | ----------------------------------------------------------- |
| Job Seeker | Browse jobs, apply for jobs, manage applications            |
| Recruiter  | Manage company, post jobs, view applicants                  |
| Admin      | Manage users, recruiters, jobs, companies, and applications |

📌 Project Purpose

This project was developed to demonstrate practical full-stack web development skills using the MERN Stack.

It covers frontend development, REST API integration, authentication, authorization, database operations, file uploads, and role-based dashboard management.

👨‍💻 Developer

Santhosh R

MERN Stack Developer

📄 License

This project is created for educational and portfolio purposes.
