let employees = [
    {
       name: 'Mohit',
       age: '23',
       salary: '5000',
       mobileno: '8650483829'

    },
    {
        name: 'Gourav ',
       age: '24',
       salary: '6000',
       mobileno: '6858434384'

    },
    {
        name: 'Arpit',
       age: '26',
       salary: '7000',
       mobileno: '685858448'


    },
    {
      name: 'Abhishek',
       age: '28',
       salary: '9000',
       mobileno: '8557474473'

    }
]
let newemployee = {
    name: 'Sourabh',
       age: '29',
       salary: '7000',
       mobileno: '8557474689'

}
function addemployees(newemployee, callback) {
    setTimeout(() => {
        console.log("Adding employee")
        employees.push(newemployee);
        console.log("employee added...")
        callback()
    } ,10000);
}
function displayemployee() {
    console.log("employee List...")
    employees.forEach((employee) => {
        console.log(employee);
    }
    )
}
// addemployees(newemployee, displayemployee);
addemployees(newemployee, () => {
     console.log("employee List...")
    employees.forEach((employee) => {
        console.log(employee);
    })
})