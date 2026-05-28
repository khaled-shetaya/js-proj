let fname = document.querySelector(".fname")
let scname = document.querySelector(".scname")
let email = document.querySelector(".email")
let password = document.querySelector(".password")
let regisbtn = document.querySelector("#regisbtn")

regisbtn.addEventListener("click" , function(e){
  e.preventDefault();
    if(fname.value==="" || scname.value ==="" || email.value==="" || password.value===""){
      alert("please fill all information")
    }else{
        localStorage.setItem("fname" , fname.value)
         localStorage.setItem("scname" , scname.value)
          localStorage.setItem("email" , email.value)
           localStorage.setItem("password" , password.value)
    
           setTimeout(()=>{
            window.location = "login.html"
           },1000)
          }
})