document.getElementById('employeeForm').onsubmit = function(event) {
    event.preventDefault();
    // Retrieve values
    const name = document.getElementById('name').value.trim();
    const job = document.getElementById('job').value.trim();
    const salary = document.getElementById('salary').value.trim();

    // Store data in localStorage
    const employee = { name, job, salary };
    localStorage.setItem('employeeDetails', JSON.stringify(employee));

    // Redirect to display page
    window.location.href = 'display.html';
};
