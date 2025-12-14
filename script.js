let userName = document.getElementById("fullName")
let userEmail = document.getElementById("userEmail")
let password = document.getElementById("confirmedPassword")
let userAge = document.getElementById("age")

 

function userNameVerify(){
    // fullName, email, password, confirmPassword, Age
    let isValid = false

    while(!isValid){
        let fullName = prompt("ENTER YOUR FULL NAME: ")

        if (fullName === null || fullName.trim().length < 2 || fullName.trim() === " ") {
            alert("Please enter your full name.");
            continue; 
        }

        else {
            userName.innerHTML = fullName
            isValid = true;
            }
        }
}

function emailVerify(){
    let isValid = false

    while(!isValid){
        let myEmail = prompt("ENTER YOUR EMAIL ADDRESS : ")

        if (myEmail === null || !myEmail.includes("@")) {
            alert("Please enter a valid email.");
            continue; 
        }

        else {
            userEmail.innerHTML = myEmail
            isValid = true;
        }
    }
}

function ageVerify(){
    let isValid = false

    while(!isValid){
        let age = prompt("Enter your age")
         if(+age === "null" || + age < 18 || age === " "){
            alert(" User cannot be less than 18 years of age")
            continue
        }
        else{
            userAge.innerHTML = age
            isValid = true
         }
    }  
    }

    function passWord(){
        let isValid = false

        while(!isValid){
            let initialPassword = prompt("Enter a Password. Note that Password must be eight characters")

            if(initialPassword === null || initialPassword.length < 8 || initialPassword === ""){
                alert("Please enter your full name.");
                continue; 
            }
            else{
                console.log("this is the final step")
                isValid = true
            }

            let confirmPassword = prompt("Almost done. Please reenter your password")
            if (confirmPassword === initialPassword){
                console.log("Password accepted")
                alert("ALL DONE. WELCOME")
            }
            else{
                alert("please reconfirm that")
            }
        }
    }        



userNameVerify()
emailVerify()
ageVerify()
passWord()