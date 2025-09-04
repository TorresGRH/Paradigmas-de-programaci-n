const students = [
  { id: 1, name: "Ana", age: 20, grade: 85, course: "JavaScript" },
  { id: 2, name: "Carlos", age: 22, grade: 92, course: "Python"  },
  { id: 1, name: "Maria", age: 19, grade: 78, course: "JavaScript"},
  { id: 3, name: "Luis", age: 21, grade: 88, course: "Java"},
  { id: 1, name: "Sofia", age: 20, grade: 95, course: "JavaScript"},
 ];

 // Estudiantes de Js con nota mayor a 80
const MejoresJs = students.filter(s => s.course === "JavaScript" && s.grade > 80);
console.log("Estudiantes de JavaScript con nota > 80:", MejoresJs);

// Promedio de notas de todos los estudiantes
const PromedioNotas = students.reduce((acc, s) => acc + s.grade, 0) / students.length;
console.log("Promedio de notas:", PromedioNotas);

// Array de estudiantes mayores de 20 años
const FiltroEdad = students.filter(s => s.age > 20).map(s => s.name);
console.log("Nombres de mayores de 20:", FiltroEdad);

// Estudiante con la nota más alta #1
const MejorEstudiante = students.reduce((max, s) => s.grade > max.grade ? s : max, students[0]);
console.log("Estudiante con mayor nota:", MejorEstudiante);