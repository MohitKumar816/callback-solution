let students = [
     {
        name : 'Ram',
        age : 22,
        marks: 52,
     },
     {
        name : 'Mohit',
        age : 23,
        marks: 54,

     },
    
     {
        name : 'Arpit',
        age : 24,
        marks: 56,
     },
     {  
        name : 'Gourav',
        age : 26,
        marks: 58,

     },
     {
        name : 'Abhishek',
        age : 29,
        marks: 57,
     }
]
let newStudent = {
    name: 'vineet',
    age: 24,
    marks: 47
}
function addStudent(newStudent, callback) {
    setTimeout(() => {
        console.log("Adding student")
        students.push(newStudent);
        console.log("Student added...")
        callback()
    } ,8000);
}
// function displayStudent() {
//     console.log("Student List...")
//     students.forEach((student) => {
//         console.log(student);
//     }
//     )
// }
//addStudent(newStudent, displayStudent);
addStudent(newStudent, () => {
     console.log("Student List...")
    students.forEach((student) => {
        console.log(student);
    })
})