const API_URL = "/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeTableBody = document.getElementById("employeeTableBody");


// Load all employees
async function loadEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();

        employeeTableBody.innerHTML = "";

        employees.forEach(employee => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>${employee.salary}</td>
                <td>
                    <button onclick="deleteEmployee(${employee.id})">
                        Delete
                    </button>
                </td>
            `;

            employeeTableBody.appendChild(row);
        });

    } catch (error) {

        console.error("Error loading employees:", error);
    }
}


// Add employee
employeeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const employee = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        department: document.getElementById("department").value,

        salary: Number(
            document.getElementById("salary").value
        )
    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)
        });

        if (!response.ok) {
            throw new Error("Failed to create employee");
        }

        employeeForm.reset();

        await loadEmployees();

    } catch (error) {

        console.error("Error creating employee:", error);
    }
});


// Delete employee
async function deleteEmployee(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete employee");
        }

        await loadEmployees();

    } catch (error) {

        console.error("Error deleting employee:", error);
    }
}


// Load employees when page opens
loadEmployees();
