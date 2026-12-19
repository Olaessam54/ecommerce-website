
export const cart = JSON.parse(localStorage.getItem('cartproducts'))||[]
export function addproductTocart(size, product ,quantity){
    const cartproduct = {
        ...product,
        quantity,
        size,
    }
    if(!size){
        alert('please select size')
        return;
    }
    const existingproduct = cart.find(item=>
       item.name === product.name &&
     item.img === product.img &&
     item.size === size
    )

    if (existingproduct) {
        existingproduct.quantity +=quantity
        
    }
    else{cart.push(cartproduct)}
    localStorage.setItem('cartproducts',JSON.stringify(cart))
    
}

export function increment(){
    
}