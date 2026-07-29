// We have 10 employees having property:
// eid, ename , mobileno, post
// we will search an employee based on id which will take 5 second 
//After getting the employee we will ftech the basic salary of that particular employee which will take 3 second
//After getting the basic salary we will calculate the gross salary of that employee

let students = [
     {
        name : 'Ram',
        age : 22,
        marks: 52,
     },
     {
        name : 'Mohit',
        age : 22,
        marks: 52,

     },
    
     {
        name : 'Abishek',
        age : 22,
        marks: 52,
     },
     {  
        name : 'Gourav',
        age : 22,
        marks: 52,

     },
     {
        name : 'Arpit',
        age : 22,
        marks: 52,
     }
]
let filteredata = []
students.forEach((student) => {
    if(student.marks > 50 ) {
        filteredata.push(student)

    }
}
)
console.log(filteredata)


      