import { cart } from "./addtocart.js"

 export const carticon = document.querySelector('.cart')
  export const carticon2 = document.querySelector('.cartic')
 export const cartbag = document.querySelector('.cartbag')
 export const closecart = document.querySelector('.closecart')
 const menulist = document.querySelector('.menulist')
 const menuicon = document.querySelector('.menuicon')
 const closemenu =document.querySelector('.closemenue')
 const cartbagcontent = document.querySelector('.cartbag-content')
 const shopcart = document.querySelector('.shopcart')
 const totalprice =document.querySelector('.total-price')
 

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
    cartbagcontent.innerHTML =""
        cart.forEach((item,index)=> {
        cartbagcontent.innerHTML +=`
         <div class="cartbag-box d-flex p-2 mt-2">
                <img src="${item.img}" class="cart-img">
                <div class="cart-product-detail ">
                     <h3 class="cart-product-title">${item.name}</h3>
                <span class="cart-product-price fw-1">${item.price}</span>
                <div class="cart-product-quantity">
                    <button class="decrement" data-index ="${index}">-</button>
                    <span class="number">${item.quantity}</span>
                    <button class="increment" data-index ="${index}">+</button>
                </div>
                </div>
               
             <i class="ri-delete-bin-6-line remove-product" data-index = "${index}"></i>
            </div>
        
        `
            
        });
    }
    displaycartbagproducts()

    shopcart.addEventListener('click',()=>{
        window.location.href='./cart.html'
    })
    const decrement = document.querySelectorAll('.decrement')
    const increment = document.querySelectorAll('.increment')
   const number = document.querySelector('.number')

   cartbagcontent.addEventListener('click',(e)=>{
    
    const index = Number(e.target.dataset.index)
    if(e.target.classList.contains('increment')){
     cart[index].quantity++;}



    else if(e.target.classList.contains('decrement') && cart[index].quantity>1){
        cart[index].quantity--;

        
     }
       else if(e.target.classList.contains('remove-product')){
        cart.splice(index,1);

        
     }

    localStorage.setItem('cartproducts',JSON.stringify(cart))
    displaycartbagproducts()
    caltotal()
   })

 


    function caltotal(){
   const total = cart.reduce((acc,item)=>{
      return acc + item.price * item.quantity;
    },0)
   totalprice.textContent = total}
    