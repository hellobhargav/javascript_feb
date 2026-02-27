const personalDetails = {
    name: "Harish",
    age: 22,
    email: '',
    address: "Nellore"
}

const companyDetails = {
    salary: 98989,
    designation: "Frontend Developer",
    company: "ABC Technologies",
    hike: undefined
}

let details = { ...personalDetails, ...companyDetails }; // concat two objects using spread operator

details = { ...details, email: "harish@gmail.com" } // update props from object

details = { ...details, mobile: 9876543210 } // add new prop to object

console.log(details);
