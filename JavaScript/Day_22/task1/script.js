const students = [
  {
    id: 101,
    name: "Aavej",
    courses: ["HTML", "JavaScript", "CSS", "React"],
    announcements: [
      "HTML Assignment Tomorrow",
      "JavaScript Test Monday",
      "React Project Friday",
      "CSS Viva Next Week",
    ],
  },

  {
    id: 102,
    name: "Dipak",
    courses: ["Python", "Java", "DBMS", "OS"],
    announcements: [
      "Python Practical",
      "Java Lab Tomorrow",
      "DBMS Assignment",
      "OS Test Friday",
    ],
  },

  {
    id: 103,
    name: "Aisha",
    courses: ["C", "C++", "DSA", "SQL"],
    announcements: ["C Practical", "C++ Viva", "DSA Project", "SQL Test"],
  },

  {
    id: 104,
    name: "Amit",
    courses: ["PHP", "Laravel", "MySQL", "Bootstrap"],
    announcements: [
      "PHP Assignment",
      "MySQL Exam",
      "Bootstrap Submission",
      "Laravel Viva",
    ],
  },

  {
    id: 105,
    name: "Priya",
    courses: ["AI", "ML", "Cloud", "Cyber Security"],
    announcements: [
      "AI Quiz",
      "ML Lab",
      "Cloud Assignment",
      "Cyber Security Exam",
    ],
  },
];

function fetchStudent() {
  let id = document.getElementById("studentId").value;

  let student = students.find((s) => s.id == id);

  if (student) {
    document.getElementById("name").innerHTML = student.name;
    document.getElementById("id").innerHTML = student.id;

    document.getElementById("welcome").innerHTML =
      "Welcome " + student.name + "!";

    let courseHTML = "";

    student.courses.forEach(function (course) {
      courseHTML += "<li>" + course + "</li>";
    });

    document.getElementById("courseList").innerHTML = courseHTML;

    let announceHTML = "";

    student.announcements.forEach(function (msg) {
      announceHTML += "<li>" + msg + "</li>";
    });

    document.getElementById("announcementList").innerHTML = announceHTML;
  } else {
    alert("Student ID Not Found");

    document.getElementById("name").innerHTML = "";
    document.getElementById("id").innerHTML = "";
    document.getElementById("welcome").innerHTML = "Welcome Student!";
    document.getElementById("courseList").innerHTML = "";
    document.getElementById("announcementList").innerHTML = "";
  }
}
