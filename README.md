# 🚀 AI Resume Analyzer

> An AI-powered Resume Analyzer built with the MERN Stack that analyzes resumes, provides ATS-style insights, identifies skill gaps, and recommends improvements based on targeted job roles.

---

## 📌 Overview

AI Resume Analyzer is a full-stack web application that helps students and job seekers evaluate and improve their resumes using AI.

The application allows users to upload their resume, compare it against a target job description, identify missing skills, receive personalized recommendations, and improve their chances of passing Applicant Tracking Systems (ATS).

---

## ✨ Features

- 📄 Upload Resume (PDF)
- 🤖 AI-powered Resume Analysis
- 🎯 ATS Compatibility Analysis
- 📊 Resume Score Generation
- 🧠 Skill Gap Detection
- 💼 Job Role Recommendations
- 📈 Personalized Improvement Suggestions
- 👤 User Authentication
- 📚 Resume History Tracking
- ⚙️ Admin Dashboard
- 🌙 Modern Responsive UI

---

## 🛠️ Tech Stack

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

### AI & APIs

- Groq AI API

### Other Tools

- Cloudinary
- JWT Authentication
- Multer
- Render
- Vercel

---

## 📂 Project Structure

```
resume-analyzer/
│
├── Backend/
│   ├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── services/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── context/
│
└── README.md
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/Abhijeet200705/resume-analyser.git
```

### Navigate to the project

```bash
cd resume-analyser
```

---

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file.

```
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

GROQ_API_KEY=YOUR_GROQ_API_KEY

CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME

CLOUDINARY_API_KEY=YOUR_API_KEY

CLOUDINARY_API_SECRET=YOUR_SECRET
```

Start Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📸 Screenshots

## Landing Page

![Landing Page](screenshots/landing-page.png)

---

## LoginPage

![loginpage](screenshots/login_page.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Upload

![Upload](screenshots/upload.png)

---

## AnalysisReport

![AnalysisReport](screenshots/analysis_report.png)

---



## 🔮 Future Improvements

- AI Interview Preparation
- Resume Version Comparison
- Resume Templates Generator
- Job Matching using AI
- Cover Letter Generator
- One-click Resume Optimization

---

## 🤝 Contributing

Contributions are welcome.

If you'd like to improve this project, feel free to fork the repository and submit a Pull Request.

---

## 👨‍💻 Author

**Abhijeet Behera**

- GitHub: https://github.com/Abhijeet200705
- LinkedIn: *(Add your LinkedIn Profile Link)*

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It motivates me to build more open-source projects.

---

## 📄 License

This project is licensed under the MIT License.
