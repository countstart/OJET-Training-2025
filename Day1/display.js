window.onload = function() {
    const outputDiv = document.getElementById('output');
    const employeeStr = localStorage.getItem('employeeDetails');

    if (employeeStr) {
        const employee = JSON.parse(employeeStr);
        outputDiv.innerHTML = `
            <div><span class="label">Name:</span> ${employee.name}</div>
            <div><span class="label">Job:</span> ${employee.job}</div>
            <div><span class="label">Salary:</span> $${employee.salary}</div>
        `;
        // Optionally clear data from storage
        // localStorage.removeItem('employeeDetails');
    } else {
        outputDiv.innerHTML = "<em>No employee details found. Please submit through the form page.</em>";
    }
};