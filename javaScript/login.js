let email = document.querySelector(".email")
let password = document.querySelector(".password")
let loginacces = document.querySelector("#loginacces")
let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")


loginbtn.addEventListener("click" , function(e){
e.preventDefault();
if(email.value === "" || password.value === ""){
    alert("Please fill all information")
}else{
    if(email.value.trim() === getEmail&&getEmail.trim() && password.value.trim()=== getPassword&&getPassword.trim()){
         setTimeout(()=>{
            window.location = "index.html"
         },1000)
    }else{
        alert("the data is wrong")
    }
}
})

