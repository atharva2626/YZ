const registrationForm = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const roll = document.getElementById("rollNumber").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    if (!name || !roll || !/^[0-9]{10}$/.test(mobile)) {
        formMessage.textContent = "Please enter all details and a valid 10-digit mobile number.";
        return;
    }

    const item = document.createElement("li");
    item.textContent = `${name} — Roll No: ${roll} — Mobile: ${mobile}`;
    studentList.appendChild(item);

    formMessage.textContent = `Registration successful. Welcome, ${name}!`;
    registrationForm.reset();
});
