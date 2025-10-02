document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "http://localhost:3000/students";
  
    const studentsTableBody = document.querySelector("#students-table tbody");
    const getStudentsBtn = document.getElementById("get-students-btn");
    const addStudentForm = document.getElementById("add-student-form");
  
    // ===== GET STUDENTS =====
    async function getStudents() {
      try {
        const response = await fetch(API_URL);
        const students = await response.json();
        renderStudents(students);
      } catch (error) {
        console.error("Помилка при отриманні студентів:", error);
      }
    }
  
    // ===== RENDER STUDENTS =====
    function renderStudents(students) {
      studentsTableBody.innerHTML = ""; // очистити таблицю
  
      students.forEach((student) => {
        const row = document.createElement("tr");
  
        row.innerHTML = `
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.course}</td>
          <td>${student.skills.join(", ")}</td>
          <td>${student.email}</td>
          <td>${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
          <td>
            <button data-id="${student.id}" class="update-btn">Оновити</button>
            <button data-id="${student.id}" class="delete-btn">Видалити</button>
          </td>
        `;
  
        studentsTableBody.appendChild(row);
      });
  
      // додаємо слухачів для кнопок після відмальовки
      document.querySelectorAll(".update-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          updateStudent(id);
        });
      });
  
      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          deleteStudent(id);
        });
      });
    }
  
    // ===== ADD STUDENT =====
    async function addStudent(e) {
      e.preventDefault();
  
      const newStudent = {
        name: document.getElementById("name").value,
        age: parseInt(document.getElementById("age").value),
        course: document.getElementById("course").value,
        skills: document.getElementById("skills").value
          .split(",")
          .map((s) => s.trim()),
        email: document.getElementById("email").value,
        isEnrolled: document.getElementById("isEnrolled").checked,
      };
  
      try {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newStudent),
        });
  
        addStudentForm.reset();
        getStudents();
      } catch (error) {
        console.error("Помилка при додаванні студента:", error);
      }
    }
  
    // ===== UPDATE STUDENT =====
    async function updateStudent(id) {
      const newCourse = prompt("Введіть новий курс студента:");
      if (!newCourse) return;
  
      try {
        await fetch(`${API_URL}/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ course: newCourse }),
        });
  
        getStudents();
      } catch (error) {
        console.error("Помилка при оновленні:", error);
      }
    }
  
    // ===== DELETE STUDENT =====
    async function deleteStudent(id) {
      if (!confirm("Ви впевнені, що хочете видалити цього студента?")) return;
  
      try {
        await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });
  
        getStudents();
      } catch (error) {
        console.error("Помилка при видаленні:", error);
      }
    }
  
    // ===== EVENT LISTENERS =====
    getStudentsBtn.addEventListener("click", getStudents);
    addStudentForm.addEventListener("submit", addStudent);
  });
  