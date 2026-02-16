let email=document.getElementById("email")
let name=document.getElementById("name")
let password=document.getElementById("password")
let phone=document.getElementById("phone")
let age=document.getElementById("Age")
const Signup=document.getElementById("Signup")
const msgerr=document.getElementById("msgeror")
const passwordError=document.getElementById("passerror")
const emailError=document.getElementById("emailError")
const nameError=document.getElementById("nameError")
const phoneError=document.getElementById("phoneError")

async function signupp() {

    

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    const nameRegex = /^[a-zA-Z\s]{3,20}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^01[0125][0-9]{8}$/;

    if (!nameRegex.test(name.value)) {
        nameError.innerHTML="Name must be 3-20 letters only"
        return;
    }

    if (!emailRegex.test(email.value)) {
         emailError.innerHTML="Please enter a valid email address"
        return;
    }

    if (!phoneRegex.test(phone.value)) {
         phoneError.innerHTML="Please enter a valid Egyptian phone number"
        return;
    }

    if (!passwordRegex.test(password.value)) {
         passwordError.innerHTML="The password is weak! It needs 8 characters: one uppercase letter, one lowercase letter, and one number."
        return;
    }

    try {
        let response = await fetch("https://note-sigma-black.vercel.app/api/v1/users/signUp", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "name": name.value,
                "email": email.value,
                "password": password.value,
                "age": age.value,
                "phone": phone.value
            })
        });
        

        let result = await response.json();
        console.log(result);
        if (result.msg === "done") {
            clearform()
            window.location.href = "signIn.html";
        }
        else{
            msgerr.innerHTML=`${result.msg}`
        }
    } catch (error) {
        console.error(error.message);
    }
    
}

function clearform(){
    name.value="";
    email.value="";
    password.value="";
    phone.value="";
    age.value="";
}