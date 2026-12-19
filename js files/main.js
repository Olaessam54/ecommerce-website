import { cart } from "./addtocart.js"

 export const carticon = document.querySelector('.cart')
  export const carticon2 = document.querySelector('.cartic')
 export const cartbag = document.querySelector('.cartbag')
 export const closecart = document.querySelector('.closecart')
 const menulist = document.querySelector('.menulist')
 const menuicon = document.querySelector('.menuicon')
 const closemenu =document.querySelector('.closemenue')
 const cartbagcontent = document.querySelector('.cartbag-content')
 

console.log(carticon2)
export  function click(element,callback) {
    element.addEventListener('click',callback)
}

export function opencart(){
    cartbag.classList.add('active')
}

export function closecartt() {
    cartbag.classList.remove('active')}

function openmenulist() {
    menulist.classList.toggle('show')
    
}
function closemenue() {
    menulist.classList.remove('show')
}

    click(carticon2,opencart)
    click(closecart,closecartt)
    click(menuicon,openmenulist)
    click(closemenu,closemenue)
    
  export function displaycartbagproducts(){
        cart.forEach(item => {
        cartbagcontent.innerHTML +=`
         <div class="cartbag-box d-flex p-2 mt-2">
                <img src="${item.img}" class="cart-img">
                <div class="cart-product-detail ">
                     <h3 class="cart-product-title">${item.name}</h3>
                <span class="cart-product-price fw-1">${item.price}</span>
                <div class="cart-product-quantity">
                    <button class="decrement">-</button>
                    <span class="number">${item.quantity}</span>
                    <button class="increment">+</button>
                </div>
                </div>
               
             <i class="ri-delete-bin-6-line remove-product"></i>
            </div>
        
        `
            
        });
    }
    displaycartbagproducts()