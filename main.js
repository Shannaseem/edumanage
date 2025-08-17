// Array to store student data
let students = [];

/* -------------------- Validation -------------------- */
function validateStudent(name, email, grade, isEditForm = false) {
  let isValid = true;
  let errorMsg = "";

  if (typeof name !== "string" || name.trim() === "") {
    errorMsg += "Name is required. ";
    isValid = false;
  }

  if (!email.includes("@") || !email.includes(".") || email.trim() === "") {
    errorMsg += "Valid email is required. ";
    isValid = false;
  }

  const gradeNum = parseInt(grade);
  if (!isEditForm && !isNaN(gradeNum)) {
    if (gradeNum < 1 || gradeNum > 12) {
      errorMsg += "Grade must be between 1 and 12. ";
      isValid = false;
    }
  } else if (
    isEditForm &&
    grade.trim() !== "" &&
    (isNaN(gradeNum) || gradeNum < 1 || gradeNum > 12)
  ) {
    errorMsg += "Grade must be between 1 and 12 or empty. ";
    isValid = false;
  }

  return { isValid, errorMsg };
}

/* -------------------- Add Student -------------------- */
function addStudent(name, email, grade) {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0");
  const uniqueId = `${datePart}-${randomPart}`;
  const student = {
    id: uniqueId,
    name: name,
    email: email,
    grade: grade || 1,
  };
  students.push(student);
  return student;
}

// Listener for Add Form
document.getElementById("studentForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const grade = document.getElementById("studentGrade").value.trim();
  const addErrorMsg = document.getElementById("addErrorMsg");

  const { isValid, errorMsg } = validateStudent(name, email, grade);
  if (!isValid) {
    addErrorMsg.textContent = errorMsg;
    return;
  }

  addErrorMsg.textContent = "";
  addStudent(name, email, parseInt(grade));
  renderStudents();
  event.target.reset();
});

/* -------------------- Sort Students -------------------- */
function sortStudents(by) {
  students.sort((a, b) => {
    if (by === "name") {
      return a.name.localeCompare(b.name);
    } else if (by === "grade") {
      const gradeA = a.grade || 0;
      const gradeB = b.grade || 0;
      return gradeA - gradeB;
    }
    return 0;
  });
  renderStudents();
}

// Listeners for Sorting
document
  .getElementById("sortName")
  .addEventListener("click", () => sortStudents("name"));
document
  .getElementById("sortGrade")
  .addEventListener("click", () => sortStudents("grade"));

/* -------------------- Filter Students -------------------- */
function filterStudentsByGrade(grade) {
  if (grade === "all") {
    return students;
  }
  const gradeNum = parseInt(grade);
  return students.filter((student) => student.grade === gradeNum);
}

/* -------------------- Render Students -------------------- */
function renderStudents(filteredStudents = students) {
  const studentList = document.getElementById("studentList");
  studentList.innerHTML = "";

  for (let student of filteredStudents) {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td><input type="checkbox" class="student-checkbox" data-id="${
              student.id
            }"></td>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.grade || "N/A"}</td>
            <td>
                <button onclick="editStudent('${student.id}')">Edit</button>
                <button onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
    studentList.appendChild(row);
  }
}

/* -------------------- Edit Student -------------------- */
function editStudent(id) {
  const student = students.find((s) => s.id === id);
  if (student) {
    const modal = document.getElementById("editModal");
    const editForm = document.getElementById("editForm");
    const editErrorMsg = document.getElementById("editErrorMsg");
    document.getElementById("editName").value = student.name;
    document.getElementById("editEmail").value = student.email;
    document.getElementById("editGrade").value = student.grade || "";

    modal.style.display = "flex";

    editForm.onsubmit = (event) => {
      event.preventDefault();
      const newName = document.getElementById("editName").value.trim();
      const newEmail = document.getElementById("editEmail").value.trim();
      const newGrade = document.getElementById("editGrade").value.trim();

      const { isValid, errorMsg } = validateStudent(
        newName,
        newEmail,
        newGrade,
        true
      );
      if (!isValid) {
        editErrorMsg.textContent = errorMsg;
        return;
      }

      editErrorMsg.textContent = "";
      student.name = newName;
      student.email = newEmail;
      student.grade = newGrade ? parseInt(newGrade) : 0;
      modal.style.display = "none";
      renderStudents();
    };
  }
}

// Listener to Close Modal
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("editModal").style.display = "none";
  document.getElementById("editErrorMsg").textContent = "";
});

/* -------------------- Delete Student -------------------- */
function deleteStudent(id) {
  students = students.filter((student) => student.id !== id);
  renderStudents();
}

/* -------------------- Bulk Delete Students -------------------- */
function deleteSelectedStudents() {
  const checkboxes = document.querySelectorAll(".student-checkbox:checked");
  const selectedIds = Array.from(checkboxes).map((cb) => cb.dataset.id);
  students = students.filter((student) => !selectedIds.includes(student.id));
  renderStudents();
}

function toggleSelectAll() {
  const selectAllCheckbox = document.getElementById("selectAll");
  const checkboxes = document.querySelectorAll(".student-checkbox");
  checkboxes.forEach((cb) => (cb.checked = selectAllCheckbox.checked));
}

// Listeners for Bulk Delete and Select All
document
  .getElementById("deleteSelected")
  .addEventListener("click", deleteSelectedStudents);
document
  .getElementById("selectAll")
  .addEventListener("change", toggleSelectAll);

/* -------------------- Search Students -------------------- */
function searchStudents() {
  const searchTerm = document
    .getElementById("searchStudent")
    .value.trim()
    .toLowerCase();
  const gradeFilter = document.getElementById("gradeFilter").value;
  let filteredStudents = filterStudentsByGrade(gradeFilter);
  filteredStudents = filteredStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm)
  );
  renderStudents(filteredStudents);
}

// Listeners for Search and Filter
document
  .getElementById("searchStudent")
  .addEventListener("input", searchStudents);
document
  .getElementById("gradeFilter")
  .addEventListener("change", searchStudents);

/* -------------------- Dark Mode Toggle -------------------- */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
}

function initDarkMode() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
}

// Listener for Dark Mode Toggle
document
  .getElementById("toggleDarkMode")
  .addEventListener("click", toggleDarkMode);

// Initialize dark mode on page load
initDarkMode();
