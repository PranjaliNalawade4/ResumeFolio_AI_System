# ResumeFolio AI

ResumeFolio AI is a full-stack web application that allows users to build resumes, generate portfolios, and analyze resumes with ATS-based scoring.

---

## Features

* Resume Builder – Create and download resumes as PDF
* Portfolio Builder – Generate a portfolio using user data
* Resume Analyzer – Get ATS score, skill breakdown, and suggestions
* User Authentication – Register and login functionality

---

## Tech Stack

**Frontend**

* React.js
* Tailwind CSS

**Backend**

* Django
* Django REST Framework
* SQLite

---

## How to Run

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py createsuperuser (Admin)
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install

# For Create React App
npm start

# OR for Vite
npm run dev
```

---

## Limitations

* Portfolio data is stored in browser local storage (not persistent across devices)
* Generated portfolio links are browser-specific
* Resume analysis is based on keyword matching (basic ATS logic)

---

## Project Structure

```bash
backend/   → Django backend  
frontend/  → React frontend  
```

---

## Author

Pranjali Nalawade
