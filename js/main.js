// مصفوفة لحفظ بيانات الطلاب
const studentsList = [];

// كلاس الطالب مع حماية البيانات (Encapsulation)
class Student {
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("من فضلك أدخل اسم الطالب.");
    }
    this.name = name.trim();
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة مساعدة للتحقق من صحة الأرقام
  #validateNumber(value, fieldName) {
    if (value === "" || value === null || value === undefined || isNaN(value)) {
      throw new Error(`حقل (${fieldName}) مطلوب ويجب أن يكون رقماً.`);
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error(`قيمة (${fieldName}) يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  set grade1(value) {
    this.#grade1 = this.#validateNumber(value, "درجة المادة الأولى");
  }
  get grade1() {
    return this.#grade1;
  }

  set grade2(value) {
    this.#grade2 = this.#validateNumber(value, "درجة المادة الثانية");
  }
  get grade2() {
    return this.#grade2;
  }

  set grade3(value) {
    this.#grade3 = this.#validateNumber(value, "درجة المادة الثالثة");
  }
  get grade3() {
    return this.#grade3;
  }

  set attendance(value) {
    this.#attendance = this.#validateNumber(value, "نسبة الحضور");
  }
  get attendance() {
    return this.#attendance;
  }

  // حساب متوسط درجات الطالب
  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// الإمساك بعناصر الصفحة
const nameInput = document.getElementById("studentName");
const attendanceInput = document.getElementById("attendance");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

// إعادة ضبط صندوق رسائل الخطأ
function resetErrorBox() {
  errorBox.className = "p-2 border rounded bg-white text-muted small";
  errorBox.textContent = "لا توجد أخطاء.";
}

// عرض رسالة خطأ
function showErrorBox(message) {
  errorBox.className = "p-2 border border-danger rounded bg-danger-subtle text-danger small";
  errorBox.textContent = message;
}

// عرض قائمة الطلاب المسجلين
function renderStudents() {
  if (studentsList.length === 0) {
    studentsListBox.className = "p-3 border rounded bg-white text-muted small";
    studentsListBox.textContent = "لا يوجد طلاب مسجلون";
    return;
  }

  studentsListBox.className = "p-2 border rounded bg-white";
  let html = `<ul class="list-group list-group-flush">`;
  studentsList.forEach((st, index) => {
    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center px-1">
        <span><strong>${index + 1}. ${st.name}</strong> (الحضور: ${st.attendance}%)</span>
        <span class="badge bg-primary rounded-pill">المتوسط: ${st.getAverage().toFixed(2)}</span>
      </li>
    `;
  });
  html += `</ul>`;
  studentsListBox.innerHTML = html;
}

// زر إضافة طالب
addStudentBtn.onclick = function () {
  try {
    resetErrorBox();

    const newStudent = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(newStudent);
    renderStudents();

    nameInput.value = "";
    attendanceInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
  } catch (error) {
    showErrorBox(error.message);
  }
};

// زر تفعيل لجنة الرأفة
mercyBtn.onclick = function () {
  const strugglingStudents = studentsList.filter((st) => {
    const avg = st.getAverage();
    return avg >= 40 && avg <= 49;
  });

  if (strugglingStudents.length === 0) {
    mercyReportBox.className = "p-3 border rounded bg-white text-muted small";
    mercyReportBox.textContent = "لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49) حالياً.";
    return;
  }

  const updatedAverages = strugglingStudents.map((st) => st.getAverage() + 5);
  const totalAfterMercy = updatedAverages.reduce((sum, avg) => sum + avg, 0);
  const overallAverage = totalAfterMercy / strugglingStudents.length;
  const namesText = strugglingStudents.map((st) => st.name).join(" ، ");

  mercyReportBox.className = "p-3 border rounded bg-success-subtle text-dark small";
  mercyReportBox.innerHTML = `
    <p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ${strugglingStudents.length}</p>
    <p class="mb-1"><strong>أسماء الطلاب:</strong> ${namesText}</p>
    <p class="mb-0"><strong>المتوسط العام لدرجاتهم بعد الرأفة:</strong> ${overallAverage.toFixed(2)}</p>
  `;
};

