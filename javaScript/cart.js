let cartItemsDiv = document.querySelector("#carts-item")
let productsInCart = localStorage.getItem("cart")
let totalPrice=0

let total = document.querySelector("#total")
  
function drawCartItems(allProducts){
 totalPrice=0 ;
  let DisplayProducts = allProducts.map((item ,index) => {
    if(item.price){
      let cleanPrice = parseFloat(item.price);
      if(!isNaN(cleanPrice)){
       totalPrice += cleanPrice
      }
     
    }
    return `
    <div class = "col-lg-6">
           <div class="card" style="display:flex">
                      <img src="${item.ImageUrl}" alt="Card image" style="width:30%">
                      <div class="card-body">
                        <h4 class="card-title" style="text-align: center;">${item.title}</h4>
                        <p class="card-text" style="text-align: center;">Price:${item.price}</p>
                        <p class="card-text" style="text-align: center;">Category: ${item.category}</p>
                        <div style="margin-left:60px ;">
                        <a href="#" onclick="removeItem(${index})" class="btn btn-danger" style="margin-left: 10px;">Remove Item</a></div>
                        </div>
                    </div>
                    </div>
        `
        
  })
cartItemsDiv.innerHTML = DisplayProducts.join("")
     
if(total){
  total.innerHTML= "Total :" + totalPrice

}

}
if(productsInCart){
  let items = JSON.parse(productsInCart)

  drawCartItems(items)
}else{
  cartItemsDiv.innerHTML = "<h2>Cart Is Empty</h2>";
}
let count =1 ;
count()

let logOut = document.querySelector(".logout")
logOut.addEventListener("click" , function(){
  localStorage.clear();
  setTimeout(()=>{
    window.location = "login.html"
  },1500)
})

function removeItem(index){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.splice(index , 1);
localStorage.setItem("cart" , JSON.stringify(cart));
location.reload();
}
