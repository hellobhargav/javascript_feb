function check() {
    const name = document.getElementById("name").value;
    const cibil = document.getElementById('cibil').value;
    const salary = document.getElementById(`salary`).value;
    const status = document.getElementById('status')
    const loanImg = document.getElementById('loanImg')

    let loanAmount = 0;

    //check eligibility
    if (cibil > 800 && salary > 60000) {
        loanAmount = "20 Lakhs";
    }
    else if (cibil > 780 && salary > 50000) {
        loanAmount = "15 Lakhs"
    }
    else if (cibil > 750 && salary > 40000) {
        loanAmount = "10 Lakhs"
    }
    else if (cibil > 720 && salary > 30000) {
        loanAmount = "5 Lakhs"
    }
    else {
        loanAmount = 0
    }



    //loan status
    if (loanAmount === 0) {
        status.textContent = 'Better Luck Next Time';
        status.classList = 'text-bg-danger p-2 my-2'
        loanImg.src = "rejected.jpg"
    }
    else {
        loanImg.src = "approved.jpg"
        status.classList = 'text-bg-success p-2 my-2'
        status.textContent = `Congratulations ${name} ! You're eligible for ${loanAmount} Loan . `;
    }



}
