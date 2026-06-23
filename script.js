// JWT TOKEN SIMULATION

function generateToken(user, role){
  return btoa(user + ":" + role + ":" + new Date().getTime());
}

// LOGIN FUNCTION

function login(){

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;
  const error = document.getElementById("error");

  // VALIDATION

  if(username === "" || password === ""){
    error.innerText = "Please enter all fields";
    return;
  }

  // ADMIN LOGIN

  if(role === "admin"){

    if(username === "admin" && password === "admin123"){

      const token = generateToken(username, role);

      localStorage.setItem("jwtToken", token);
      localStorage.setItem("role", role);

      openStore();

    }else{
      error.innerText = "Invalid Admin Credentials";
    }

  }

  // CUSTOMER LOGIN

  else{

    const token = generateToken(username, role);

    localStorage.setItem("jwtToken", token);
    localStorage.setItem("role", role);

    openStore();
  }

}

// LOGOUT FUNCTION

function logout(){

  localStorage.removeItem("jwtToken");
  localStorage.removeItem("role");

  location.reload();
}

// OPEN STORE

function openStore(){

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("mainPage").style.display = "block";

  const role = localStorage.getItem("role");

  if(role === "admin"){

    document.getElementById("adminBanner").innerHTML = `
      <div class="admin-panel">
        Administrator Access Enabled
      </div>
    `;
  }

  loadProducts();
}

// PRODUCT DATA

const products = [

  {
    name:"Brown Paper Bags-Pack of 25",
    price:"₹120",
    image:"images/brown paper bags.jpg",
    desc:"Eco friendly brown paper bags for shopping and packaging."
  },

  {
    name:"Disposable Bagasse Paper Plates 9 Inch-Pack of 5",
    price:"₹180",
    image:"images/disposable bagasse paper plates.jpg",
    desc:"Disposable biodegradable bagasse plates pack of 5."
  },

  {
    name:"Colored Paper Cups 250ml",
    price:"₹140",
    image:"images/colored paper cups 250ml.jpg",
    desc:"Premium colorful paper cups pack of 30."
  },

  {
    name:"Paper Napkins For Home",
    price:"₹390",
    image:"images/paper napkins for home-400.jpg",
    desc:"Soft disposable napkins pack of 400."
  },

  {
    name:"Air Fryer Paper Liners",
    price:"₹350",
    image:"images/airfryer.jpg",
    desc:"Disposable air fryer paper liners pack of 100."
  },

  {
    name:"Silver Disposable Paper Plates",
    price:"₹150",
    image:"images/paper plate silver disposable.jpg",
    desc:"Elegant silver coated disposable paper plates pack of 50"
  },

  {
    name:"3 Compartment Paper Plates",
    price:"₹250",
    image:"images/disposable paper plates 3 compartment.jpg",
    desc:"Disposable meal trays with 3 compartments pack of 100."
  },

  {
    name:"Disposable Paper Bowls & Containers",
    price:"₹299",
    image:"images/disposable paper bowls and containers.webp",
    desc:"Paper bowls and food containers for takeaway and home use."
  }

];

// CART

let cart = 0;

// LOAD PRODUCTS

function loadProducts(){

  const container = document.getElementById("productContainer");

  container.innerHTML = "";

  products.forEach(product => {

    container.innerHTML += `

      <div class="product-card">

        <img src="${product.image}" alt="">

        <div class="product-info">

          <h3>${product.name}</h3>

          <p>${product.desc}</p>

          <div class="price">${product.price}</div>

          <button class="add-cart" onclick="addToCart()">
            Add To Cart
          </button>

        </div>

      </div>

    `;
  });

}

// ADD TO CART

function addToCart(){

  cart++;

  document.getElementById("cartCount").innerText = cart;

  alert("Product added to cart!");
}

// AUTO LOGIN

window.onload = function(){

  const token = localStorage.getItem("jwtToken");

  if(token){
    openStore();
  }

}