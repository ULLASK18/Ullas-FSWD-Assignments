// Assignment 7: Student Manager

const students = [
    { name: "Ullas", marks: [85, 90, 78, 92, 88] },
    { name: "Rahul", marks: [70, 65, 80, 75, 72] },
    { name: "Priya", marks: [95, 98, 92, 96, 94] },
    { name: "Sneha", marks: [60, 55, 62, 58, 64] }
];

function calculateAverage(marks) {
    const sum = marks.reduce((acc, curr) => acc + curr, 0);
    return (sum / marks.length).toFixed(2);
}

function displayStudents() {
    const tableBody = document.getElementById('student-table-body');
    
    students.forEach(student => {
        const average = calculateAverage(student.marks);
        const status = average >= 75 ? "Distinction" : average >= 50 ? "Pass" : "Fail";
        
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.marks.join(', ')}</td>
                <td><strong>${average}</strong></td>
                <td class="${status.toLowerCase()}">${status}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
        
        console.log(`${student.name} - Average: ${average} (${status})`);
    });
}

// Run when the page loads
window.onload = displayStudents;
