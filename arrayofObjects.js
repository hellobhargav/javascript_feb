const employees = {
    data: [
        {
            name: "Harish",
            designation: "React Developer",
            salary: 89784,
            onsite: false,
        },
        {
            name: "Suresh",
            designation: "Node Developer",
            salary: 79784,
            onsite: false,
        },
        {
            name: "Mahesh",
            designation: "React Developer",
            salary: 69784,
            onsite: true,
        },
        {
            name: "Lokesh",
            designation: "Node Developer",
            salary: 59784,
            onsite: true,
        }
    ]

}

const output = employees.data.map((emp) => {
    return emp.designation
})


console.log(output);
