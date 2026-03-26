document.addEventListener('DOMContentLoaded',()=>{
    const  productList= document.getElementById("product-list");
    const  cartItems= document.getElementById("cart-items");
    const  emptyCartMessage= document.getElementById("empty-cart");
    const  cartTotalMessage= document.getElementById("cart-total");
    const  checkoutButton= document.getElementById("checkout-btn");
    const  totalPriceDisplay= document.getElementById("total-price");


    const products=[
        {id : 1 , name : "Car", price : 29.99},
         {id : 2 , name : "Bike", price : 19.99},
          {id : 3 , name : "Aeroplane", price : 59.9999}
        
    ];
    const cart=[];

    products.forEach(product => {
       const productDiv= document.createElement('div');
       productDiv.classList.add('product');
       productDiv.innerHTML = `
       <span>${product.name} - $${product.price.toFixed(2)} </span>
       <button data-id="${product.id}">Add to Cart</button>`;

       productList.appendChild(productDiv);
       
       


    });
    productList.addEventListener('click',(e)=>{
        
        if(e.target.tagName==='BUTTON'){
         const productId= parseInt( e.target.getAttribute('data-id'))
         const product=products.find(p=>p.id ===productId)
        addToCart(product);
        }
       })

       function addToCart(product){
        cart.push(product)
       renderCart()
       
       }

       function renderCart(){
        cartItems.innerText="";
        let totalPrice=0;
        if(cart.length>0){
            emptyCartMessage.classList.add('hidden')
            cartTotalMessage.classList.remove("hidden");
            cart.forEach((item,index) => {
                totalPrice+= item.price;
               const cartItem= document.createElement('div');
              
               cartItem.innerHTML=`
               ${item.name} - $${item.price.toFixed(2)}`
              
               cartItems.appendChild(cartItem)
              totalPriceDisplay.textContent= `${totalPrice.toFixed(2)}`
            });
        }
        else{
            emptyCartMessage.classList.remove('hidden');
            totalPriceDisplay.textContent= `$0`
        }
       }

      checkoutButton.addEventListener('click',()=>{
        cart.length=0;
        alert("Checkout Successful")
        renderCart()
      })

})