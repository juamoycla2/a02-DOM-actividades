const students = [
  { name: "Ana", grade: 8.5 },
  { name: "Luis", grade: 4 },
  { name: "Marta", grade: 10 },
  { name: "Pablo", grade: 6 },
  { name: "Eva", grade: 3.5 },
  { name: "Iván", grade: 7 },
];

const gradesSum = students.reduce((sum, student) => sum + student.grade, 0);
const average = students.length > 0 ? gradesSum / students.length : 0;
const passedStudents = students.filter((student) => student.grade >= 5);
const names = students.map((student) => student.name);
const somebodyHasTen = students.some((student) => student.grade === 10);
const allGradesValid = students.every((student) => student.grade >= 0 && student.grade <= 10);
const highestGrade = students.reduce((highest, student) => Math.max(highest, student.grade), 0);

const passedNames = passedStudents.map((student) => student.name);

document.getElementById("result").textContent =
  `Nota media: ${average.toFixed(2)}\n` +
  `Aprobados: ${passedNames.join(", ")}\n` +
  `Nombres: ${names.join(", ")}\n` +
  `¿Alguien tiene un 10? ${somebodyHasTen}\n` +
  `¿Todas las notas están entre 0 y 10? ${allGradesValid}\n` +
  `Nota máxima: ${highestGrade}`;
