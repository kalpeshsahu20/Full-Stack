let person = {
    name: "Rahul",
    age: 21
};

person.age = 25;
person.name = "Aman";

console.log(person);

let employee = {
    name: "Amit",
    salary: 30000,
    department: "IT"
};

delete employee.salary;

console.log(employee);