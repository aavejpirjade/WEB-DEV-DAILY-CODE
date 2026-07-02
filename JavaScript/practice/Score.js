let mark = prompt("Enter the marks :");
let grade;

if(mark <= 100 && mark >= 90) {
  grade = "Grade = A";
}else if (mark <= 89 && mark >= 70) {
  grade = "Grade = B";
}else if (mark <= 69 && mark >= 60) {
  grade = "Grade = C";
}else if (mark <= 59 && mark >= 50) {
  grade = "Grade = D";
}else {
  grade = "Grade = F ××";
}

console.log(grade);
