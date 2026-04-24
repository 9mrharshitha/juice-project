function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}


function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price, id) {
    let qty = document.getElementById(id).value;

    if (qty <= 0) {
        alert("Enter valid quantity");
        return;
    }

    let cart = getCart();

   
    let found = cart.find(item => item.name === name);

    if (found) {
        found.qty = parseInt(found.qty) + parseInt(qty);
    } else {
        cart.push({
            name: name,
            price: price,
            qty: parseInt(qty)
        });
    }

    saveCart(cart);
    alert(name + " added to cart!");
}

function showCart() {
    let cart = getCart();
    let html = "";
    let total = 0;

    if (cart.length === 0) {
        html = "Cart is empty";
    }

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        total += itemTotal;

        html += `
            ${item.name} × ${item.qty} = ₹${itemTotal}
            <button onclick="removeItem(${index})">Remove</button>
            <br><br>
        `;
    });

    document.getElementById("cart").innerHTML = html;
    document.getElementById("total").innerText = "Total: ₹" + total;
}


function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    showCart();
}

function clearCart() {
    localStorage.removeItem("cart");
    showCart();
}


function placeOrder() {
    let nameInput = document.getElementById("customerName");

    if (!nameInput) {
        alert("Name field not found!");
        return;
    }

    let name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    let cart = getCart();

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    localStorage.setItem("customerName", name);

   
    localStorage.removeItem("cart");

    
    window.location.href = "success.html";
}