# React Resume Builder App
A user-friendly frontend-only resume builder application built with React.js and Material UI (MUI). Users can fill out a detailed form with their personal, education, experience, skills, and other resume details, choose from multiple themes, create new resumes, and download them as PDF files using html2pdf.js.
This project was created to practice form handling, dynamic rendering, theme customization, and PDF generation in React. No backend required everything runs client-side! 🚀
Main Resume Form Screenshot

## 📦 Technologies Used

React.js (Create React App or Vite)
Material UI (MUI) for responsive components and themes
html2pdf.js for generating and downloading PDFs
React Hook Form or Formik (for form management, if used)
LocalStorage (for saving draft resumes, if implemented)

## 🦄 Features
Here's what you can do with the Resume Builder:

Fill Detailed Form: Complete resume sections like personal info, education, work experience, skills, projects, and more through an intuitive multi-step form.
Multiple Themes: Choose from pre-built themes (e.g., modern, classic, creative) to customize the resume look powered by MUI's theme provider.
New Resume Option: Start a fresh resume anytime with a "New Resume" button to reset and create from scratch.
Preview & Edit: Real-time preview of the resume as you type, with easy edit options.
PDF Download: Export the final resume as a downloadable PDF using html2pdf.js captures the HTML layout perfectly.
Responsive design the app works on desktop and mobile, thanks to MUI.
Basic validation for required fields and data formats.

## 🎯 How it Works

Open the app and select "New Resume" to start fresh.
Fill out the form sections (personal, education, etc.) data is handled dynamically.
Choose a theme from the options to style your resume.
Preview the formatted resume in real-time.
Click "Download PDF" html2pdf.js converts the HTML to a downloadable PDF file.

## 👩🏽‍🍳 The Process & What I Learned
I started by setting up React with MUI for quick component building and theming.
Focused on:

Creating a multi-section form with dynamic fields (e.g., add/remove experiences).
Implementing MUI themes for customizable resume styles.
Integrating html2pdf.js to handle PDF generation without a server.
Managing state for form data and preview rendering.
Adding "New Resume" functionality to reset state.

## 📚 What I Learned

MUI Theming: How to create and switch between multiple themes dynamically.
Form Management: Handling complex forms with validation and multi-step navigation.
PDF Generation: Using html2pdf.js to convert React components to PDFs seamlessly.
State Management: Efficiently storing and resetting resume data.
Responsive UI: Leveraging MUI for mobile-friendly designs without extra effort.

## 💭 How Can It Be Improved?

Add more themes and color schemes
Support for multiple languages or sections (e.g., certifications, languages)
Save/load resumes from localStorage or JSON files
Add drag-and-drop reordering of sections
Integrate AI suggestions for content (e.g., via an API)
Add print preview optimizations
Unit tests with Jest for form components

## 🚦 Running the Project Locally
To run the project in your local environment, follow these steps:
1. npm install (Install dependencies)
2. npm start (Start the app)

## Screenshots

### Main View
![Main View](mainview.png)

### Resume Builder
![Resume Builder](ResumeBuilder.png)
