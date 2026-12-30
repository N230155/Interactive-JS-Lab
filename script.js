
// FOOD ITEMS

const foodItems = [

    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        image: "assets/vegfriedrice.webp"
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        image: "assets/biryani.jpg"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        image: "assets/masaladosa.jpg"
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50,
        image: "assets/sandwich.jpg"
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        image: "assets/juice.jpg"
    },

    {
        id: 6,
        name: "Pizza",
        price: 120,
        image: "assets/pizza.jpg"
    }

];


// CART ARRAY

let cart = [];


// DISPLAY FOOD ITEMS

function displayFood() {

    const foodMenu = document.getElementById("foodMenu");

    foodMenu.innerHTML = "";

    foodItems.forEach(item => {

        foodMenu.innerHTML += `
            <div class="food-card" data-tilt>

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

    // VANILLA TILT INITIALIZATION

    VanillaTilt.init(document.querySelectorAll(".food-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3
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
// TYPEWRITER.JS ANIMATION

const typewriter = new Typewriter("#typewriter", {
    loop: true,
    delay: 70,
    deleteSpeed: 40
});

typewriter
    

    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()

    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(1500)
    .deleteAll()

    .start();
// PARTICLES.JS ANIMATION

particlesJS("particles-js", {

    "particles": {

        "number": {
            "value": 60,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#00bcd4"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.6
        },

        "size": {
            "value": 3,
            "random": true
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00bcd4",
            "opacity": 0.4,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 3,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {

        "detect_on": "canvas",

        "events": {

            "onhover": {
                "enable": true,
                "mode": "repulse"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            },

            "resize": true
        },

        "modes": {

            "repulse": {
                "distance": 100
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true

});