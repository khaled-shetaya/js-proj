let allProducts = document.querySelector(".parent")
let customize = document.querySelector(".search")
let products = [
    {
       ImageUrl : "images/617llGeE4WL._AC_UL480_FMwebp_QL65_.webp",
       id : 1 ,
       title : "Golden watch",
       price : 90+"$",
       category : "Watches",
    },
    {
       ImageUrl : "images/61YUXsgcTTL._AC_UL480_FMwebp_QL65_.webp",
       id : 2 ,
       title : "Golden watch",
       price : 200+"$",
       category : "Earring",
    },
    {
       ImageUrl : "images/41npa7uqNbL._AC_UL480_FMwebp_QL65_.webp",
       id : 3 ,
       title : "Silver Bracelet",
       price : 150+"$",
       category : "Necklace",
    },
    {
       ImageUrl : "images/black watch.webp",
       id : 4 ,
       title : "Golden Watch",
       price : 350+"$",
       category : "Watches",
    },
    {
       ImageUrl : "images/silver set rings.webp",
       id : 5 ,
       title : "Silver Set Rings",
       price : 580+"$",
       category : "Rings",
    },
    {
       ImageUrl : "images/silver necklace.webp",
       id : 6 ,
       title : "Silver Necklace",
       price : 150+"$",
       category : "Necklace",
    },
    {
       ImageUrl : "images/set necklace.webp",
       id : 7 ,
       title : "Set Necklace",
       price : 500+"$",
       category : "Necklace",
    },

    {
       ImageUrl : "images/set golden bracelet.webp",
       id : 8 ,
       title : "Set Golden Bracelet",
       price : 300+"$",
       category : "Bracelet",
       
    },
    {
       ImageUrl : "images/black bracelet.webp",
       id : 9 ,
       title : "Black Bracelet",
       price : 100+"$",
       category : "Bracelet",
    },
]

function drawItems(arr){
    let x = arr.map((item)=>{
        return `
                   <div class="card" style="width:310px">
                      <img class="card-img-top" src="${item.ImageUrl}" height="420px" alt="Card image">
                      <div class="card-body">
                        <h4 class="card-title" style="text-align: center;">${item.title}</h4>
                        <p class="card-text" style="text-align: center;">Price:${item.price}</p>
                        <p class="card-text" style="text-align: center;">Category: ${item.category}</p>
                        <div style="margin-left:60px">
                        <a href="#" onclick="addToCart(event,${item.id})" class="btn btn-primary" style="margin-left": 10px;">Add To Cart</a></div>
                      </div>
                    </div>
        `
    }
      
).join("")
      
    allProducts.innerHTML = x;
}

drawItems(products)

customize.onkeyup = function(){
   let value = customize.value.toLowerCase();
   var filterd = products.filter((item)=>
   item.title.toLowerCase().includes(value)  
);
drawItems(filterd)

}

// buttons//////////////////////////////////////

let registerbtn = document.querySelector(".reg")
let loginbtn = document.querySelector(".log")

registerbtn.addEventListener("click" , function(){
window.location = "register.html"
})
loginbtn.addEventListener("click" , function(){
window.location = "login.html"
})
// sign in ///////////////////////////////////////////////////
let links = document.querySelector(".links")
let userInfo = document.querySelector(".userInfo")
let user = document.querySelector(".fname")

if(localStorage.getItem("email")){
links.remove();
userInfo.style.display = "flex";
user.innerHTML ="Hello,"+ localStorage.getItem("fname")
}
let logOut = document.querySelector(".logout")
logOut.addEventListener("click" , function(){
  localStorage.clear();
  setTimeout(()=>{
    window.location = "login.html"
  },1500)
})
// ////////////////////////////////////////////////


function addToCart(event, id) {
    event.preventDefault();
  let cartBtn = event.target
    if (localStorage.getItem("email")) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let choosenItem = products.find((item) => item.id === id);
        if(choosenItem){
          cart.push(choosenItem);
           localStorage.setItem("cart", JSON.stringify(cart));
           console.log("product added")
        }
        
       
    } else {
        window.location = "login.html";
    }
}

   let cartIcon = document.querySelector("#cart")
   cartIcon.addEventListener("click" , function(){
      window.location = "cart.html"
   })

   