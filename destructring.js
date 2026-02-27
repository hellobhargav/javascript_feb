const data = {
    name: 'Harish',
    age: 22,
    email: 'harish@gmail.com',
    address: 'Nellore',
    salary: 98989,
    designation: 'Frontend Developer',
    company: 'ABC Technologies',
    hike: undefined,
    mobile: 9876543210
}

const { salary, hike, ...details } = data

console.log(details);
