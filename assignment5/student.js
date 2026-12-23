const students = [
{
id: 1,
name: "Rahul Patil",
email: "rahul@gmail.com",
course: "MERN Stack",
marks: 85,
city: "Pune",
isActive: true,
},
{
id: 2,
name: "Priya Sharma",
email: "priya@gmail.com",
course: "Java",
marks: 92,
city: "Mumbai",
isActive: true,
},
{
id: 3,
name: "Amit Deshmukh",
email: "amit@gmail.com",
course: "Python",
marks: 68,
city: "Pune",
isActive: false,
},
{
id: 4,
name: "Sneha Joshi",
email: "sneha@gmail.com",
course: "MERN Stack",
marks: 75,
city: "Nashik",isActive: true,
},
{
id: 5,
name: "Rohan Shinde",
email: "rohan@gmail.com",
course: "Java",
marks: 55,
city: "Mumbai",
isActive: true,
},
{
id: 6,
name: "Neha Pawar",
email: "neha@gmail.com",
course: "Python",
marks: 88,
city: "Pune",
isActive: true
},
];


students.forEach(student => console.log(student));

students.map(({ name, email, course }) => console.log({ name, email, course }));

students.filter(student => student.course === "MERN Stack").forEach(student => console.log(student));

students.filter(student => student.marks > 75).forEach(student => console.log(student));

console.log(students.find(student => student.id === 3));

[...students].sort((a, b) => b.marks - a.marks).forEach(student => console.log(student));

students.map(student => student.name.toUpperCase()).forEach(name => console.log(name));
