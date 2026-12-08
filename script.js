const students = [
    {
        name: "Khushi",
        marks: 92,
        class: "BCA 1st Year",
        address: "Rajpura"
    },
    {
        name: "Aman",
        marks: 85,
        class: "BCA 1st Year",
        address: "Patiala"
    },
    {
        name: "Simran",
        marks: 95,
        class: "BCA 2nd Year",
        address: "Mohali"
    },
    {
        name: "Rahul",
        marks: 78,
        class: "BCA 3rd Year",
        address: "Chandigarh"
    },
    {
        name: "Priya",
        marks: 88,
        class: "BCA 2nd Year",
        address: "Ludhiana"
    }
];

const container = document.getElementById("studentContainer");
const searchBox = document.getElementById("search");

function displayStudents(data) {

    container.innerHTML = "";

    data.forEach(student => {

        container.innerHTML += `
            <div class="card">
                <h3>${student.name}</h3>
                <p><strong>Marks:</strong> ${student.marks}</p>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Address:</strong> ${student.address}</p>
            </div>
        `;
    });
}

displayStudents(students);

searchBox.addEventListener("keyup", () => {

    const searchValue = searchBox.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});