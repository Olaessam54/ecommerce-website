import{ click, closecartt , opencart, closecart ,carticon ,carticon2 ,cartbag } from "./main.js";
import { products } from "./products.js";
import { addproductTocart } from "./addtocart.js";

click(carticon2,opencart);
click(closecart,closecartt)
console.log(closecart)

const params = new URLSearchParams(window.location.search)
const id =Number(params.get('id'))
const product = products[id]
const proddetails = document.querySelector('.proddetails')

function displayproductsdetails(){
    
              proddetails.innerHTML+=`
             <div class="col-12 col-md-6">
            <img src="${product.img}" class="w-100">
        </div>
        <div class="col-12 col-md-6">
            <h4>Aerodyno DSEA98 Shoe </h4>
            <p>${product.price}</p>
            <p>Reviews (415)</p>
            <div class="d-flex flex-column gap-3">
                <div class="btnss">
             <button type="button" class="decrement border-0" id="btn1" > - </button> 
             <span class="numofitems">1</span>
                <button type="button"  class="increment border-0" id="btn2"> + </button>
                </div>
              
            <select id="size" name="size" class="py-2">
    <option value="">Select Size</option>
    <option value="small">Small</option>
    <option value="medium">Medium</option>
    <option value="large">Large</option>
</select>
            
            <button class="add">Add</button>
            </div>
        </div>
        
        `
        
    
    
   
}
displayproductsdetails()

const add = document.querySelector('.add')
add.addEventListener('click',()=>{
    const size = document.querySelector('#size').value
    const quantity = Number(document.querySelector('.numofitems').textContent)
    addproductTocart(size, product ,quantity)
    

})

const increment = document.querySelector('#btn2')
const decrement = document.querySelector('#btn1')
let quantity = Number(document.querySelector('.numofitems').textContent)

increment.addEventListener('click',
    ()=>{
        quantity++
        document.querySelector('.numofitems').textContent = quantity
    }
)
decrement.addEventListener('click',
    ()=>{
        if (quantity > 0) {
            quantity--;
             document.querySelector('.numofitems').textContent = quantity
        }
    }
)
