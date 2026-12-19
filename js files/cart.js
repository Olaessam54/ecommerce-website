
import{ click, closecartt , opencart, closecart ,carticon ,carticon2 ,cartbag } from "./main.js";
click(carticon2,opencart);
click(closecart,closecartt)
console.log(closecart)
import { cart } from "./addtocart.js";
const cartproducts = document.querySelector('.cartproducts')
const totalprice = document.querySelector('.totalprice')
const subtotal = document.querySelector('.subt') 
const deliverycost =Number(document.querySelector('.delcost').textContent)
 
function displaycartproducts(){
    cartproducts.innerHTML = ""
    cart.forEach(product=> {
      cartproducts.innerHTML +=`
        <div class="d-flex  container mt-2">
            <img src="${product.img}" class="w-25">
            <div class="d-flex flex-column justify-content-center p-2 m-2">
                <h6>${product.name} </h6>
                <p>${product.price}</p>
                <p class="p-0 m-0" 
                >${product.size}</p>
                <p>${product.quantity}</p>
            </div>

        </div>
     `
      
      
    });

}

displaycartproducts()
calculattotal()

console.log(cart);
 function calculattotal() {
    const total = cart.reduce((acc,item)=>{
    return acc + (Number(item.price) * item.quantity)
    

},0)
subtotal.textContent = total 

totalprice.textContent = total + deliverycost
    
}



calculattotal()