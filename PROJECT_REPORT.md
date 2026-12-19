# PROJECT REPORT
## MESS MANAGEMENT SYSTEM (MessMate)

### 1. Introduction
MessMate is a simple web-based frontend project designed to present common information for a college or hostel mess. It provides a weekly meal schedule, a student registration interface and monthly fee information.

### 2. Problem Statement
In a small mess, students may need to check meal schedules and provide their details. A simple web page can make this information easier to access and demonstrate how basic web technologies can support mess administration.

### 3. Objectives
- Create a user-friendly mess information webpage.
- Display breakfast, lunch and dinner schedules.
- Provide a student registration form.
- Validate basic input fields.
- Display sample monthly fee information.

### 4. Scope
The current version is a frontend prototype for academic demonstration. It does not provide secure accounts, persistent data storage or online payments.

### 5. Software Requirements
- Operating system: Windows, Linux or macOS.
- Editor: Visual Studio Code or any text editor.
- Browser: Chrome, Edge or Firefox.
- Technologies: HTML5, CSS3 and JavaScript.

### 6. Hardware Requirements
- Computer or laptop.
- Minimum 2 GB RAM recommended.
- Keyboard, mouse and display.

### 7. Modules
**Home:** Introduces the MessMate system.

**Food Menu:** Shows a weekly table with breakfast, lunch and dinner.

**Student Registration:** Accepts student name, roll number and mobile number. JavaScript checks required fields and validates the 10-digit mobile number. Valid entries are displayed on the page.

**Mess Fees:** Shows a sample monthly fee of ₹3,000. The amount is illustrative and should be replaced with the actual mess fee.

### 8. System Design / Working
1. The user opens `index.html` in a browser.
2. The browser loads the HTML structure and links the CSS and JavaScript files.
3. The user can view the weekly menu and fee information.
4. The user enters registration details and submits the form.
5. JavaScript validates the input.
6. If the input is valid, a registration item is added to the page. Otherwise, a message is displayed.

### 9. Testing
| Test | Input / Action | Expected result |
|---|---|---|
| Open website | Open index.html | Home page is displayed |
| View menu | Select Menu | Weekly menu appears |
| Empty registration | Submit blank form | Validation message appears |
| Invalid mobile | Enter fewer than 10 digits | Validation message appears |
| Valid registration | Enter all valid details | Student appears in registration list |

### 10. Advantages
- Simple and easy to use.
- Works in a modern web browser.
- No database setup is needed.
- Demonstrates HTML, CSS and JavaScript concepts.

### 11. Limitations
- Data is not saved permanently.
- No admin or student authentication.
- No attendance tracking.
- No real payment processing.
- Menu and fee details are static sample content.

### 12. Future Enhancements
- Connect a MySQL database through a backend.
- Add admin and student login.
- Add, edit and delete student records.
- Maintain daily attendance.
- Allow the admin to update food menus.
- Generate monthly fee receipts and payment reports.

### 13. Conclusion
MessMate demonstrates a basic college mess management webpage using HTML, CSS and JavaScript. It provides a clear menu display and a working frontend registration demonstration. Database and administration features can be added in a future version.
