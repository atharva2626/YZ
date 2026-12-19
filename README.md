# MessMate – Mess Management System

## 1. Project overview
MessMate is a beginner-friendly college mini-project built with HTML, CSS and JavaScript. It provides a weekly food menu, a student registration form, and sample monthly fee information.

## 2. Objectives
- Display a weekly mess menu in a clear table.
- Collect basic student registration details.
- Validate that a mobile number contains 10 digits.
- Show registrations during the current browser session.
- Present sample monthly mess fee information.

## 3. Technologies
- HTML5: webpage structure and form.
- CSS3: layout, colours, responsive styling and table design.
- JavaScript: form validation and adding registrations to the page.

## 4. Project files
- `index.html` – all page sections and the registration form.
- `style.css` – visual design and responsive layout.
- `script.js` – registration validation and display behaviour.
- `README.md` – project documentation and run instructions.
- `PROJECT_REPORT.md` – report content for college submission.

## 5. How to run
1. Extract `Mess_Management_System.zip`.
2. Open the extracted `Mess_Management_System` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Navigate to Student Registration and enter a name, roll number and 10-digit mobile number.
5. Submit the form. The registration appears below the form.

No server, database or installation is required.

## 6. Important limitation
This is a frontend demo, not a production-ready management system. Registrations are held only in the current page memory and disappear after refresh. The fee section is informational only; there is no payment gateway, login, admin panel, database or real payment processing.

## 7. Suggested future scope
A full version can add PHP or another backend, MySQL database, secure admin/student login, persistent student records, attendance, editable menus, fee receipts and payment status.

## 8. Viva questions
1. What is HTML? – HTML is the markup language used to structure web pages.
2. What is CSS? – CSS styles the appearance and layout of web pages.
3. What is JavaScript used for here? – It validates the registration form and displays submitted student details.
4. What does `event.preventDefault()` do? – It prevents the form's default page reload when submitting.
5. What is responsive design? – It makes a page adapt to different screen sizes.
6. Are the registrations stored permanently? – No. This demo stores them only in the current page memory.
