# Laxmi Finance Web App

A full-stack finance web application built with **Spring Boot** (backend) and **HTML/CSS/JavaScript** (frontend).

## Features
- Loan products with interest rate details
- EMI Calculator (Years/Months toggle)
- Branch locations across Maharashtra
- Employee contact details per branch
- Client enquiry form with email notification
- Notification panel with clickable application details
- Applications admin section
- Works offline with static fallback data

## Tech Stack
- **Backend:** Spring Boot 3.2, Spring Data JPA, H2 (in-memory), JavaMailSender
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Font Awesome, Poppins font

## Run Backend
```bash
cd backend
mvn spring-boot:run
```
Server starts on `http://localhost:8081`

## Open Frontend
Open `frontend/index.html` in your browser.

## Email Setup
In `backend/src/main/resources/application.properties`, replace `GMAIL_APP_PASSWORD` with a 16-char [Google App Password](https://myaccount.google.com/apppasswords).

## Contact
- Phone: +91 95357 94982
- Email: praveenwalad07@gmail.com
