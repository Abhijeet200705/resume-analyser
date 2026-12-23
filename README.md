# 🚀 AI Resume Analyzer

> **An AI-powered Resume Analyzer built with the MERN Stack that analyzes resumes, provides ATS-style insights, identifies skill gaps, and recommends improvements based on targeted job roles.**

---

## 📌 Overview

AI Resume Analyzer is a full-stack web application developed during my **MERN Stack Internship**. It helps students and job seekers evaluate and improve their resumes using Artificial Intelligence.

The application allows users to upload a resume, compare it with a target job description, analyze ATS compatibility, identify missing skills, receive personalized recommendations, and track previous resume analyses through a user-friendly dashboard.

---

## ✨ Key Features

- 📄 Upload Resume (PDF)
- 🤖 AI-powered Resume Analysis
- 🎯 ATS Compatibility Analysis
- 📊 Resume Score Generation
- 🧠 Skill Gap Detection
- 💼 Job Role Recommendations
- 📈 Personalized Improvement Suggestions
- 👤 Secure User Authentication (JWT)
- 📚 Resume Analysis History
- ⚙️ Admin Dashboard
- 🌙 Modern & Responsive User Interface

---

## 🚀 Project Highlights

- Built using the MERN Stack
- AI Integration with Groq API
- Secure Authentication using JWT
- Cloudinary Integration for Resume Uploads
- Responsive and Modern UI
- Clean & Scalable Project Architecture

---

# 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Context API

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### AI Integration

- Groq API

### Other Tools

- JWT Authentication
- Cloudinary
- Multer
- Git & GitHub

---

# 📂 Project Structure

```text
resume-analyser/
│
├── Backend/
│   ├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── config/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   └── assets/
│
├── screenshots/
│
├── package.json
├── render.yaml
└── README.md
```

---

# ⚙️ Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/Abhijeet200705/resume-analyser.git
```

### Navigate to the Project

```bash
cd resume-analyser
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file and add the following:

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

GROQ_API_KEY=YOUR_GROQ_API_KEY

CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME

CLOUDINARY_API_KEY=YOUR_API_KEY

CLOUDINARY_API_SECRET=YOUR_API_SECRET
```

Start the backend server:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Deploy to Vercel

Deploy the frontend and backend as separate Vercel projects from this repository:

1. Import the repository in Vercel and set the backend project's **Root Directory** to `Backend`.
2. Add these backend environment variables in **Settings → Environment Variables**:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `GROQ_API_KEY`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `EMAIL_USER` and `EMAIL_PASS` for email verification
   - `CLIENT_URL` set to the frontend's production origin (for example, `https://your-frontend.vercel.app`)
3. Deploy the backend and verify `https://your-backend.vercel.app/api/health`.
4. Import the same repository again as a frontend project with **Root Directory** set to `frontend`. Set `VITE_API_URL` to `https://your-backend.vercel.app/api`, then deploy.
5. Add the final frontend production origin to the backend's `CLIENT_URL` if it changed, then redeploy the backend.

Vercel Hobby Functions have a 4.5 MB request-body limit. Resume and job-description uploads are capped at 4 MB to leave room for multipart request overhead.

### Rotate the Groq API key safely

1. Create a new API key in the Groq Console. Do not put it in this repository or share it in chat.
2. In the backend Vercel project, add the new value as `GROQ_API_KEY` for Production (and Preview if you use previews).
3. Redeploy the backend, then verify resume analysis works.
4. After confirming the new key works, revoke the old key in the Groq Console.

Never commit `.env` files or put backend secrets in the frontend's `VITE_*` variables.

---

# 📸 Project Screenshots

## 🏠 Landing Page

![Landing Page](screenshots/landing.png)

---

## 🔐 Login Page

![Login Page](screenshots/login_page.png)

---

## 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 📤 Resume Upload

![Resume Upload](screenshots/upload.png)

---

## 🤖 AI Resume Analysis Report

![Analysis Report](screenshots/analysis_report.png)

---

# 🔮 Future Enhancements

- 🤖 AI Interview Preparation
- 📝 AI Cover Letter Generator
- 📄 Resume Version Comparison
- 💼 AI-powered Job Matching
- 🎨 Resume Templates Library
- ⚡ One-click Resume Optimization
- 📊 Recruiter Analytics Dashboard
- 🌐 Live Deployment

---

# 👨‍💻 Author

### Abhijeet Behera

**Computer Science Engineering Student**  
**MERN Stack Developer | Exploring AI & Full Stack Development**

**GitHub:**  
https://github.com/Abhijeet200705

**LinkedIn:**  
https://www.linkedin.com/in/abhijeet-behera-9469b0321

---

# 🙏 Acknowledgement

This project was developed during my **MERN Stack Internship** as a practical implementation of full-stack web development concepts. It combines the MERN Stack with AI-powered resume analysis to provide users with actionable insights for improving their resumes.

---

⭐ **If you like this project, don't forget to give it a Star!**