let userName = document.getElementById("fullName")
let userEmail = document.getElementById("userEmail")
let password = document.getElementById("confirmedPassword")
let userAge = document.getElementById("age")


function userRegistration(){
    // fullName, email, password, confirmPassword, Age

    let fullName = prompt("ENTER YOUR FULL NAME: ")
    if (fullName.length < 2){
        alert('FULL NAME MUST BE AT LEAST 2 CHARACTERS LONG.')
    }
    else{
        console.log(fullName)
        userName.innerHTML = fullName
    }

    let myEmail = prompt("ENTER YOUR EMAIL ADDRESS")
    if(!myEmail.includes("@")){
        alert("enter a valid email address")
    }
    else{
        console.log(myEmail)
        userEmail.innerHTML = myEmail
    }

    let initialPassword = prompt('enter your Password')
    let confirmPassword = prompt("enter your password again")

    if (confirmPassword === initialPassword){
    console.log("Password accepted")
    password.innerHTML = confirmPassword
    }
    else{
        alert('reconfirm your password')
    }

    let age = prompt("Enter your age")
    if(+age <18){
        alert(" User cannot be less than 18 years of age")
    }
    else{
        console.log(age)
        userAge.innerHTML = age
    }
}

userRegistration()