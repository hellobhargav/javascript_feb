function validate() {
    const username = document.data.username.value;
    const mobile = document.data.mobile.value;
    const email = document.data.email.value


    const nameError = document.getElementById('nameError');
    const mobileError = document.getElementById('mobileError');
    const emailError = document.querySelector("#emailError")

    const alphaExp = /^[a-zA-Z\s]+$/;
    const numExp = /^[0-9]+$/;
    const emailExp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    let nameStatus = false;
    let mobileStatus = false;
    let emailStatus = false;


    //Name Validation

    if (username === "") {
        nameError.textContent = 'Name is Mandatory';
    }
    else {
        if (username.match(alphaExp)) {
            nameError.textContent = "";
            nameStatus = true;
        }
        else {
            nameError.textContent = "Name should be in alphabetics"
        }
    }

    //Mobile Validation
    if (mobile === "") {
        mobileError.textContent = 'Mobile Number is Mandatory'
    }
    else {
        if (mobile.match(numExp)) {
            if (mobile.length === 10) {
                mobileError.textContent = '';
                mobileStatus = true;
            }
            else {
                mobileError.textContent = 'Mobile Number should be 10 Digits'
            }
        }
        else {
            mobileError.textContent = 'Mobile Number should be in Numaric Values'
        }
    }



    //Email Validation
    if (email === '') {
        emailError.textContent = 'Email Address is Mandatory'
    }
    else {
        if (email.match(emailExp)) {
            emailError.textContent = '';
            emailStatus = true;
        }
        else {
            emailError.textContent = 'Invalid Email Address'
        }
    }



    //Return Logic
    if (nameStatus && mobileStatus && emailStatus) {
        return true
    }
    else {
        return false
    }
}