const hamburger = document.querySelector(".hamburger");
const ul = document.querySelector(".navbar");
const bars = document.querySelector(".fa-bars");
const xmark = document.querySelector(".fa-xmark")
hamburger.addEventListener("click", () => {
    
    bars.classList.toggle("active");
    xmark.classList.toggle("active");
    ul.classList.toggle("active");

});
const links =document.querySelectorAll(".navbar a");
links.forEach((link) =>{
    link.addEventListener("click", ()=>{
        ul.classList.remove("active");
        bars.classList.add("active");
xmark.classList.remove("active");
    });
});

const btn = document.querySelector(".btn");
const BTN = document.querySelector("#BTN");
const shop = document.querySelector(".shop");
const products= document.querySelector("#products");
const Explore = document.querySelector(".explore");
const logo = document.querySelector(".logo");
const hero = document.querySelector(".hero");
const whyEdel = document.querySelector(".WHY-EDEL");
const btn4 = document.querySelector(".btn4");
btn.addEventListener("click", () =>{
     products.scrollIntoView({
        behavior:"smooth"
    });
});
BTN.addEventListener("click", () => {
    products.scrollIntoView({
        behavior:"smooth"
    })
})
shop.addEventListener("click", () =>{
    products.scrollIntoView({
        behavior:"smooth"
    });
});
Explore.addEventListener("click", () =>{
    products.scrollIntoView({
        behavior:"smooth"
    });
});
logo.addEventListener("click", () =>{
  hero.scrollIntoView({
    behavior:"smooth"
  })
});
btn4.addEventListener("click",()=>{
    whyEdel.scrollIntoView({
behavior:"smooth"
    })
});
const buyButtons = document.querySelectorAll(".btn3");
const modal = document.querySelector(".modal");
const close = document.querySelector(".close");

const modalTitle = document.querySelector(".modal-title");

const modalPrice = document.querySelector(".modal-price");
const modalDescription = document.querySelector(".modal-description");

const prd = [
    {
        id: 1,
        name: "Classic hody",
        
        price: "35$",
          description: "A classic and comfortable hody for everyday use.",
           
    },
     {
        id: 2,
        name: "Hody",
       
        price: "45$",
         description: "A stylish hody with a modern and comfortable design."
    },
    {
        id: 3,
        name: "Modern hody",
       
        price: "69$",
         description: "A premium modern hody with an elegant design."
    }
];
let selectedProduct = null;
const cart = [];
const cartCount =document.querySelector(".cart-count");
const addCart = document.querySelector(".add-cart");

buyButtons.forEach((button) =>{
    button.addEventListener("click", () =>{
        const id = button.dataset.id;
        const product = prd.find(item => item.id == id);
        
        console.log(product);
        modalTitle.textContent = product.name;
        selectedProduct = product ;
        modalPrice.textContent = product.price;
        modalDescription.textContent = product.description;
        modal.classList.add("active");
    });
   
});
 close.addEventListener("click", () =>{
        modal.classList.remove("active");
    });
addCart.addEventListener("click", ()=> {
   cart.push(selectedProduct);
   cartCount.textContent = cart.length;
     displayCart();
   modal.classList.remove("active");
});
const cartIcon = document.querySelector(".cart");
const cartModal = document.querySelector(".cart-modal");
const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");
const cartCheckout = document.querySelector("checkout");
const cartClose = document.querySelector(".cart-close");
cartIcon.addEventListener("click", ()=>{
cartModal.classList.add("active")
});
cartClose.addEventListener("click", () =>{
        cartModal.classList.remove("active");
    });
function displayCart() {
    cartItems.innerHTML = "";
    cart.forEach((product, index) =>{
         const item = document.createElement("div"); 
   item.innerHTML =` <h3>${product.name}</h3>
   <p>${product.price}</p>
   <button class="remove-cart">Remove</button>
   ;`
 
     cartItems.appendChild(item);

       const removeButton = item.querySelector(".remove-cart");
       
  removeButton.addEventListener("click", ()=> {
    cart.splice(index, 1);
    cartCount.textContent = cart.length;
    displayCart();
  });
    });
    const total = cart.reduce((sum, product)=>{
       return sum + parseFloat(product.price);
    }, 0);
    cartTotal.textContent = `Total: ${total}$`;
   
   
}



