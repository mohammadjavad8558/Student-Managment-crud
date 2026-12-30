const API_URL = "/api/students";

const form = document.getElementById("student-form");
const tableBody = document.getElementById("students-table");
const formTitle = document.getElementById("form-title");
const submitButton = document.getElementById("submit-btn");
const cancelButton = document.getElementById("cancel-edit");
const formMessage = document.getElementById("form-message");
const countElement = document.getElementById("student-count");

let editingStudentId = null;

function showFormMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.style.color = isError ? "#c33d48" : "#26835d";
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });

  if (!response.ok) {
    let message = "خطایی رخ داد.";
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch (_) {}
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

async function loadStudents() {
  tableBody.innerHTML = '<tr><td colspan="6" class="empty">در حال دریافت اطلاعات...</td></tr>';
  try {
    const students = await request(API_URL);
    countElement.textContent = new Intl.NumberFormat("fa-IR").format(students.length);

    if (students.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6" class="empty">هنوز دانشجویی ثبت نشده است.</td></tr>';
      return;
    }

    tableBody.innerHTML = "";
    students.forEach((student) => {
      const row = document.createElement("tr");
      [student.id, student.full_name, student.email, student.major, student.age].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      const actionsCell = document.createElement("td");
      actionsCell.className = "actions";

      const editButton = document.createElement("button");
      editButton.className = "edit";
      editButton.textContent = "ویرایش";
      editButton.addEventListener("click", () => startEdit(student));

      const deleteButton = document.createElement("button");
      deleteButton.className = "danger";
      deleteButton.textContent = "حذف";
      deleteButton.addEventListener("click", () => deleteStudent(student.id, student.full_name));

      actionsCell.append(editButton, deleteButton);
      row.appendChild(actionsCell);
      tableBody.appendChild(row);
    });
  } catch (error) {
    tableBody.innerHTML = '<tr><td colspan="6" class="empty">دریافت اطلاعات ناموفق بود.</td></tr>';
    document.getElementById("list-message").textContent = error.message;
  }
}

function getFormData() {
  return {
    full_name: document.getElementById("full_name").value.trim(),
    email: document.getElementById("email").value.trim(),
    major: document.getElementById("major").value.trim(),
    age: Number(document.getElementById("age").value),
  };
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const studentData = getFormData();

  try {
    if (editingStudentId === null) {
      await request(API_URL, { method: "POST", body: JSON.stringify(studentData) });
      showFormMessage("دانشجو با موفقیت ثبت شد.");
    } else {
      await request(`${API_URL}/${editingStudentId}`, {
        method: "PUT",
        body: JSON.stringify(studentData),
      });
      showFormMessage("اطلاعات دانشجو ویرایش شد.");
    }
    resetForm();
    await loadStudents();
  } catch (error) {
    showFormMessage(error.message, true);
  }
});

function startEdit(student) {
  editingStudentId = student.id;
  document.getElementById("full_name").value = student.full_name;
  document.getElementById("email").value = student.email;
  document.getElementById("major").value = student.major;
  document.getElementById("age").value = student.age;

  formTitle.textContent = `ویرایش اطلاعات دانشجو شماره ${student.id}`;
  submitButton.textContent = "ذخیره تغییرات";
  cancelButton.classList.remove("hidden");
  showFormMessage("اطلاعات را تغییر دهید و ذخیره کنید.");
  document.getElementById("full_name").focus();
}

async function deleteStudent(studentId, studentName) {
  if (!confirm(`آیا از حذف دانشجوی «${studentName}» مطمئن هستید؟`)) return;

  try {
    await request(`${API_URL}/${studentId}`, { method: "DELETE" });
    if (editingStudentId === studentId) resetForm();
    await loadStudents();
    showFormMessage("دانشجو حذف شد.");
  } catch (error) {
    showFormMessage(error.message, true);
  }
}

function resetForm() {
  form.reset();
  editingStudentId = null;
  formTitle.textContent = "ثبت دانشجوی جدید";
  submitButton.textContent = "ثبت دانشجو";
  cancelButton.classList.add("hidden");
}

cancelButton.addEventListener("click", () => {
  resetForm();
  showFormMessage("");
});

document.getElementById("refresh-btn").addEventListener("click", loadStudents);

loadStudents();
