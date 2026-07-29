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
function addStudent(newStudent) {
    setTimeout(() => {
        console.log("Adding student")
        students.push(newStudent);
        console.log("Student added...")
    } ,3000);
}
function displayStudent() {
    students.forEach((student) => {
        console.log(student);
    }
    )
}
addStudent(newStudent)
displayStudent()

