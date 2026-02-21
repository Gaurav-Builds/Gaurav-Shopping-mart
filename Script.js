function login() {
    let user = document.getElementById("username").value;
    if(user === "") {
        alert("Enter username");
    } else {
        localStorage.setItem("user", user);
        window.location.href = "index.html";
    }
}

function checkLogin() {
    let user = localStorage.getItem("user");
    if(!user) {
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    window.location.href = "login.html";
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to cart");
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = document.getElementById("cartCount");
    if(count) count.innerText = cart.length;
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let div = document.getElementById("cartItems");
    let total = 0;
    div.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;
        div.innerHTML += `
            <p style="text-align:center;">
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </p>`;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function goToPayment() {
    window.location.href = "payment.html";
}

function makePayment() {
    localStorage.removeItem("cart");
    window.location.href = "success.html";
}