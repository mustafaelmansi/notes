const signIn=document.getElementById("signIn")
const email=document.getElementById("email")
const password=document.getElementById("password")
const mssgeror=document.getElementById("mssgeror")
let usertoken;


signIn.addEventListener("click", async function(e) {
    e.preventDefault()
    try{
        let res=await fetch("https://note-sigma-black.vercel.app/api/v1/users/signIn",{
        method:"post",
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
        "email":email.value,
        "password":password.value
        })
    })
    let finalres=await res.json()
    usertoken=finalres.token
    
    localStorage.setItem("userToken", usertoken);

    if(finalres.msg==="done"){
        window.location.href="notes.html"
    }
    }
    catch (error) {
        console.error(error.message);
    }
});
