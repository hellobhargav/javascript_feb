const salaries = [89, 85, 47, 90, 95, 69, 91, 84];

const total = salaries.reduce((prev, current) => {
    return prev + current
})

console.log(total);
