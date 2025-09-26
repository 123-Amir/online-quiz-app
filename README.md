# Live Link - https://interactive-quiz-web-q8aq.bolt.host/
# 🎯 Online Quiz Application  

A full-stack **Online Quiz Application** built with **React + Supabase**.  
It provides a seamless quiz experience with a modern UI, robust backend, and responsive design.  

Users can attempt quizzes, track progress, and review their results in real time.  

---

## 🚀 Features  

### 🔹 Backend (Supabase)  
- **Database Schema**: `quizzes`, `questions`, and `options` tables  
- **Sample Data**: Pre-loaded JavaScript fundamentals quiz  
- **API Endpoints**:  
  - `/quiz-questions` → Fetch quiz questions (without answers)  
  - `/submit-quiz` → Validate answers & calculate scores  
- **Security**: Row Level Security (RLS) enabled with public read access  

### 🔹 Frontend (React + Vite)  
- **Start Page**: Clean welcome screen with quiz details  
- **Question Navigation**: Previous/Next navigation with smooth transitions  
- **Progress Tracking**: Visual progress bar and counter  
- **Results Page**: Detailed score breakdown with review of missed questions  
- **Responsive UI**: Works on desktop, tablet, and mobile  
- **Retake Quiz**: Restart functionality for multiple attempts  

---

## 🛠️ Tech Stack  

- **Frontend**: React, TypeScript, Vite, TailwindCSS  
- **Backend**: Supabase (PostgreSQL + Auth + Functions)  
- **Deployment**: Vercel (frontend), Supabase (backend) 
