// navbar home..
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let shops = document.getElementById("shops");
let reviews = document.getElementById("reviews");
let blogs = document.getElementById("blogs");
let contacts = document.getElementById("contacts");


shops.addEventListener("click", ()=>{
    shops.style.color="rgb(0, 196, 196)";
    reviews.style.color="white";
    blogs.style.color="white";
    contacts.style.color="white";

})

reviews.addEventListener("click", ()=>{
    reviews.style.color="rgb(0, 196, 196)";
    shops.style.color="white";
    blogs.style.color="white";
    contacts.style.color="white";
})

blogs.addEventListener("click", ()=>{
    blogs.style.color="rgb(0, 196, 196)";
    reviews.style.color="white";
    shops.style.color="white";
    contacts.style.color="white";
})

contacts.addEventListener("click", ()=>{
    contacts.style.color="rgb(0, 196, 196)";
    reviews.style.color="white";
    blogs.style.color="white";
    shops.style.color="white";
})


// navbar
let icon = document.querySelector(".icon");
let ul = document.querySelector("ul");

icon.addEventListener("click", () => {
  ul.classList.toggle("showData");

  if (ul.className == "showData") {
    document.getElementById("bar").className = "fa-solid fa-xmark";
  } else {
    document.getElementById("bar").className = "fa-solid fa-bars";
  }
});

// item page

let card = document.querySelectorAll(".crd");
let pageImg = document.querySelector("#itemImg");
let container = document.querySelector(".container");

let nav = document.querySelector("nav");
let itemPage = document.querySelector(".itemPage");
itemPage.style.display = "none";

console.log(pageImg);
console.log(card);

card.forEach(function (curValue) {
  curValue.addEventListener("click", function () {
    itemPage.style.display = "block";
    itemPage.style.display = "flex";

    container.style.display = "none";
    let imgSrc = curValue.firstElementChild.src;
    pageImg.src = imgSrc;

     


    let contentPage = document.querySelector(".content");
    let buyPage = document.querySelector(".buyPage");

    document.getElementById("buyBtn").addEventListener("click", function () {
      buyPage.style.padding = "44px";
      buyPage.style.display = "block";

      contentPage.innerHTML = `
             
         
        <h3>Enter Detail : </h3>
        <input type="text" placeholder="Enter Your Name" id="name"> <br>
        <input type="text" placeholder="Enter Your Adress" id="adress"> <br>
        <input type="text" placeholder="Enter Your Mobile Number" id="num"> <br>
        <h3>Payment Option :</h3>
        <select name="" id="">
            <option value="Google-Pay">Google-Pay</option>
            <option value="Phone-Pay">Phone-Pay</option>
            <option value="Bharat-Pay">Bharat-Pay</option>
            <option value="Cash on Delivery">Cash on Delivery</option>


        </select><br>
        
         
            `;

      let submitBtn = document.createElement("button");
      submitBtn.innerText = "Submit";

      contentPage.appendChild(submitBtn);
      submitBtn.addEventListener("click", function () {
        let name = document.getElementById("name");
        let address = document.getElementById("adress");
        let num = document.getElementById("num");

        if (name.value == "" && address.value == "" && num.value == "") {
          alert("Please Enter Detail");
        } else {
          alert("Your Response Recorded");
          buyPage.style.display = "none";
        }
      });

      document.querySelector(".cross").addEventListener("click", function () {
        buyPage.style.display = "none";
      });
    });
  });
});




// connect


function connect(){
    let name = document.getElementById("name");
    let num = document.getElementById("number");
 

    if(name.value == "" && num.value == ""){
        alert("Fill Detail")
    }else{
        alert("Thanks For Connecting")
    }

}
// GET CART
function getCart() {
    let cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}

// SAVE CART
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ADD TO CART
function addToCart() {
    let itemName = document.querySelector(".itemPage .itemText h2:nth-child(1)").innerText;
    let itemPrice = document.querySelector(".itemPage .itemText h2:nth-child(2)").innerText;
    let itemQty = document.querySelector(".itemPage .itemText input").value;
    let itemImg = document.getElementById("itemImg").src;

    let item = {
        name: itemName,
        price: itemPrice,
        quantity: itemQty,
        image: itemImg
    };

    // Get current cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);

    // Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
}
// function buyNow(name, price, image) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     let existingItem = cart.find(item => item.name === name);

//     if (existingItem) {
//         existingItem.quantity += 1;
//     } else {
//         cart.push({
//             name: name,
//             price: price,
//             image: image,
//             quantity: 1
//         });
//     }

//     localStorage.setItem("cart", JSON.stringify(cart));

//     window.location.href = "checkout.html";
// }






// // OPEN CART
// function openCart() {
//     alert("Cart icon clicked");
//     document.getElementById("cartPage").style.display = "block";
//     displayCartItems();
// }
// function openCart() {
//     document.getElementById("cartPage").style.display = "block";
//     displayCartItems(); // show latest cart items
// }

// function closeCart() {
//     document.getElementById("cartPage").style.display = "none";
// }





// // SHOW CART ITEMS
// function displayCartItems() {
//     let cartItemsDiv = document.getElementById("cartItems");
//     cartItemsDiv.innerHTML = "";

    // Get latest cart from localStorage
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     if (cart.length === 0) {
//         cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
//         return;
//     }

//     cart.forEach((item) => {
//         let div = document.createElement("div");
//         div.classList.add("cartItem");
//         div.innerHTML = `
//             <img src="${item.image}" width="50" style="margin-right:10px;">
//             <div>
//                 <p>${item.name}</p>
//                 <p>${item.price}</p>
//                 <p>Qty: ${item.quantity}</p>
//             </div>
//         `;
//         cartItemsDiv.appendChild(div);
//     });
// }

