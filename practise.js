// let Students = [
//     {
//        name: 'Mohit',
//        age: 23,
//        course: 'Mca'

//     },
//     {
//       name: 'Gourav',
//       age: 24,
//       course: 'Mca'
//     },
//     {
//       name: "Arpit",
//       age: 26,
//       course: 'Mca'
//     },
//     {
//       name: 'Abhishek',
//       age: 28,
//       course: 'Mca'
//     },
    
// ]
// let newStudent ={
//     name: 'Dinesh',
//     age: 28,
//     course: 'Mca'
// }
// function addStudent(newStudent) {
//     setTimeout(() => {
//       console.log("Adding Student")
//       Students.push(newStudent);
//       console.log("Student added")
//     } ,8000);
// }
// function displayStudents() {
//   Students.forEach((Student) => {
//     console.log(Student);
//   }
//   )
// }
// addStudent(newStudent)
// displayStudents()

let Students = [
    {
       name: 'Mohit',
       age: 23,
       course: 'Mca'

    },
    {
      name: 'Gourav',
      age: 24,
      course: 'Mca'
    },
    {
      name: "Arpit",
      age: 26,
      course: 'Mca'
    },
    {
      name: 'Abhishek',
      age: 28,
      course: 'Mca'
    },
    
]
let newStudent ={
    name: 'Dinesh',
    age: 28,
    course: 'Mca'
}
function addStudent(newStudent,callback) {
  setTimeout(() => {
  console.log("Adding Student")
  Students.push(newStudent);
  console.log("Student Added...")
  callback()
  },3000);
  
}

function displayStudent()
{
  console.log("Student list...")
  Students.forEach((Student) => {
    console.log(Student)
  })
}
addStudent(newStudent,displayStudent);

