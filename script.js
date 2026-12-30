
// EMPLOYEE REGISTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim().toLowerCase();
        let phone = document.getElementById("phone").value.trim();
        let employeeId = document.getElementById("employeeId").value.trim();
        let department = document.getElementById("department").value;
        let designation = document.getElementById("designation").value.trim();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let message = document.getElementById("message");

        if (password !== confirmPassword) {
            message.innerText = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        let users = JSON.parse(localStorage.getItem("employee_users")) || [];

        let existingEmail = users.find(user => user.email === email);
        let existingId = users.find(user => user.employeeId === employeeId);

        if (existingEmail) {
            message.innerText = "Email already registered!";
            message.style.color = "red";
            return;
        }

        if (existingId) {
            message.innerText = "Employee ID already exists!";
            message.style.color = "red";
            return;
        }

        let newUser = {
            name,
            email,
            phone,
            employeeId,
            department,
            designation,
            password
        };

        users.push(newUser);

        localStorage.setItem("employee_users", JSON.stringify(users));

        message.innerText = "Registration successful!";
        message.style.color = "green";

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1000);

    });
}


// EMPLOYEE LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail").value.trim().toLowerCase();
        let password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("employee_users")) || [];

        let user = users.find(function(employee) {
            return employee.email === email &&
                   employee.password === password;
        });

        let message = document.getElementById("loginMessage");

        if (user) {

            let currentUser = {
                name: user.name,
                email: user.email,
                phone: user.phone,
                employeeId: user.employeeId,
                department: user.department,
                designation: user.designation
            };

            sessionStorage.setItem(
                "employee_currentUser",
                JSON.stringify(currentUser)
            );

            window.location.href = "dashboard.html";

        } else {

            message.innerText = "Invalid email or password!";
            message.style.color = "red";

        }

    });
}


// EMPLOYEE DASHBOARD

let dashboard = document.getElementById("employeeName");

if (dashboard) {

    let employee = JSON.parse(
        sessionStorage.getItem("employee_currentUser")
    );

    if (!employee) {

        window.location.href = "login.html";

    } else {

        document.getElementById("employeeName").innerText = employee.name;
        document.getElementById("displayName").innerText = employee.name;
        document.getElementById("displayEmployeeId").innerText = employee.employeeId;
        document.getElementById("displayEmail").innerText = employee.email;
        document.getElementById("displayPhone").innerText = employee.phone;
        document.getElementById("displayDepartment").innerText = employee.department;
        document.getElementById("displayDesignation").innerText = employee.designation;

    }
}


// EMPLOYEE LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        sessionStorage.removeItem("employee_currentUser");

        window.location.href = "login.html";

    });

}
