
import{ click, closecartt , opencart, closecart ,carticon ,carticon2 ,cartbag } from "./main.js";
import { products } from "./products.js";
click(carticon2,opencart);
click(closecart,closecartt)
console.log(closecart)
const productrow = document.querySelector('.prrow')



function displayproducts() {
    products.forEach((product,index) => {
    productrow.innerHTML +=`
      <div class="col-12 col-md-4 prod">
        
                <img src="${product.img}" class="w-100 proimage" data-index="${index}" onerror="console.log('Image not found:', this.src)">
                <h6>${product.title}</h6>
                <p class="m-0 p-0">${product.name} </p>
                <span>${product.price}</span>
                  <div class="addtocart">Add to cart</div>
               
            </div>
    
    `
        
    });

    
}

displayproducts()

const imgs = document.querySelectorAll('.proimage')

for (let i = 0; i < imgs.length; i++) {
  
    imgs[i].addEventListener('click',()=>{
          const index = imgs[i].dataset.index
        window.location.href = `./productdetails.html?id=${index}`
    })
    
}
