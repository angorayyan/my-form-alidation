
function validateForm(){
    let valid = true;

    


    let fullname = document.getElementById('fullname').value.trim()
    if(fullname === "" || fullname === null){
        document.getElementById('nameError').innerText = 'Error! Name is Required. '
        valid = false
    } else {
        document.getElementById('nameError').innerText=''
    }

    let email = document.getElementById('email').value.trim()
    if(email === "" || email === null){
        document.getElementById('emailError').innerText = 'Error! Email is Required. '
        valid = false
    } else {
        document.getElementById('emailError').innerText=''
    }

    let password = document.getElementById('password').value.trim()
    if(password === "" || password === null){
        document.getElementById('passwordError').innerText = 'Error! password is Required. '
        valid = false
    } else if (password.length < 8 ) {
        document.getElementById('passwordError').innerText='Password must be atleast 8 characters'
    } else{
        document.getElementById('passwordError').innerText = ''
    }

    let repeatPassword = document.getElementById('repeat-password').value.trim()
    if(repeatPassword === "" || repeatPassword === null){
        document.getElementById('password2Error').innerText = 'pls repeat your password.'
        valid = false
    } else if (repeatPassword !== password ) {
        document.getElementById('password2Error').innerText='Password does not match'
        valid = false
    } else{
        document.getElementById('password2Error').innerText = ''
    }


return valid;
}