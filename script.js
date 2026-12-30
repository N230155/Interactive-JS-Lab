// FOOD ITEMS

const foodItems = [

    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        icon: "🍚"
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        icon: "🍗"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        icon: "🥞"
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50,
        icon: "🥪"
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        icon: "🧃"
    },

    {
        id: 6,
        name: "Pizza",
        price: 120,
        icon: "🍕"
    }

];


// CART ARRAY

let cart = [];


// DISPLAY FOOD ITEMS

function displayFood() {

    let menu = document.getElementById("foodMenu");

    menu.innerHTML = "";

    foodItems.forEach(function(food) {

        menu.innerHTML += `

            <div class="food-card">

                <div class="food-icon">
                    ${food.icon}
                </div>

                <h3>${food.name}</h3>

                <p>Fresh and delicious food</p>

                <p class="food-price">
                    ₹${food.price}
                </p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>

        `;

    });

}


// ADD TO CART

function addToCart(id) {

    let food = foodItems.find(function(item) {

        return item.id === id;

    });

    let existingItem = cart.find(function(item) {

        return item.id === id;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1

        });

    }

    displayCart();

}


// DISPLAY CART

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

    }

    cart.forEach(function(item) {

        cartItems.innerHTML += `

            <div class="cart-item">

                <b>${item.name}</b>

                <div>

                    <button onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <input
                        type="number"
                        min="1"
                        value="${item.quantity}"
                        onchange="changeQuantity(${item.id}, this.value)"
                    >

                    <button onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

                <b>₹${item.price * item.quantity}</b>

                <button
                    class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    calculateBill();

}


// INCREASE QUANTITY

function increaseQuantity(id) {

    let item = cart.find(function(food) {

        return food.id === id;

    });

    item.quantity++;

    displayCart();

}


// DECREASE QUANTITY

function decreaseQuantity(id) {

    let item = cart.find(function(food) {

        return food.id === id;

    });

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);

        return;

    }

    displayCart();

}


// CHANGE QUANTITY

function changeQuantity(id, value) {

    let item = cart.find(function(food) {

        return food.id === id;

    });

    let quantity = parseInt(value);

    if (!Number.isNaN(quantity) && quantity >= 1) {

        item.quantity = quantity;

    } else {

        item.quantity = 1;

    }

    displayCart();

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(function(item) {

        return item.id !== id;

    });

    displayCart();

}


// CALCULATE SUBTOTAL

function calculateSubtotal() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    return subtotal;

}


// CALCULATE DISCOUNT

const calculateDiscount = (amount) => {

    return amount * 0.10;

};


// CALCULATE GST

const calculateGST = function(amount) {

    return amount * 0.05;

};


// CALCULATE FINAL BILL

function calculateBill() {

    let subtotal = calculateSubtotal();

    let discount = calculateDiscount(subtotal);

    let amountAfterDiscount = subtotal - discount;

    let gst = calculateGST(amountAfterDiscount);

    let total = amountAfterDiscount + gst;

    document.getElementById("subtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("discount").innerHTML =
        discount.toFixed(2);

    document.getElementById("gst").innerHTML =
        gst.toFixed(2);

    document.getElementById("total").innerHTML =
        total.toFixed(2);

}


// PLACE ORDER

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart!");

        return;

    }

    let answer = confirm("Are you sure you want to place your order?");

    if (answer) {

        let name = prompt("Enter your name:");

        if (name === null || name.trim() === "") {

            alert("Please enter your name.");

            return;

        }

        let finalAmount =
            document.getElementById("total").innerHTML;

        alert(
            "Thank you " + name +
            "! Your order has been placed successfully."
        );

        document.getElementById("orderOutput").innerHTML =

            "Order placed successfully! " +
            "Customer: " + name +
            " | Total Amount: ₹" + finalAmount;

        cart = [];

        displayCart();

    }

}


// INITIAL DISPLAY

displayFood();

displayCart();