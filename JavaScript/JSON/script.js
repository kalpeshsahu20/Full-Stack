const college=[
    {
        collegeName : "SIRT",
        studentname : "Rahul",
        age : 18,
        branch : "CSIT",
        projects : [{projectName : "abcd", timeline:2 , role : "xyz"}],

    },
    {
        collegeName : "SIRTE",
        studentname : "Kalpesh",
        age : 21,
        branch : "CSE",
        projects : [
            {projectName : "abcd", timeline:2 , role : "xyz"},
            {projectName : "ded", timeline:4 , role : "abc"},
        ],

    },
    {
        collegeName : "LNTC",
        studentname : "Hemant",
        age : 18,
        branch : "AIDS",
        projects : [{projectName: "abcd", timeline :2, role:"pqrr"}]
    },
]



console.log(college);


college[1].collegeName="IIT Bombay";
college [0].studentname= "MAYur";
delete college [2].age;
'aeh'


const products = [
    {
        name : "Wheat",
        description :"High qualitiy sehore wheat available at the cheapest rate",
    },
]



//parse
let data = '{"name":"Rahul","age":21}';

let obj = JSON.parse(data);

console.log(obj.name);
console.log(obj.age);



let employee = {
    name: "Amit",
    salary: 30000,
    skills: ["Java", "JavaScript", "HTML"]
};

console.log(employee.name);
console.log(employee.salary);
console.log(employee.skills[0]);
console.log(employee.skills[1]);


var studentname = "Kalpesh";
var marks = 97;

console.log("Name of student", studentname,"marks obtained",marks);

console.log(`Name of student ${studentname} marks obtained ${marks}`);

console.log(`Name of student ${studentname}
marks obtained ${marks}`);




