var cibil = 750;
var salary = 62983;

if (cibil > 800 && salary > 60000) {
    console.log('Congratulations ! Youre Eligible for 20 Lakhs Loan');
}
else if (cibil > 780 && salary > 50000) {
    console.log('Congratulations ! Youre Eligible for 15 Lakhs Loan');
}
else if (cibil > 750 && salary > 40000) {
    console.log('Congratulations ! Youre Eligible for 10 Lakhs Loan');
}
else if (cibil > 720 && salary > 30000) {
    console.log('Congratulations ! Youre Eligible for 5 Lakhs Loan');
}
else {
    console.log('Better Luck Next Time');
}