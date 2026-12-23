// ======================================
// 1. VARIABLES AND FOOD ITEMS
// ======================================

const foodItems = [
    { id: 1, name: "Pizza", price: 120, icon: "🍕" },
    { id: 2, name: "Burger", price: 80, icon: "🍔" },
    { id: 3, name: "Chicken Biryani", price: 150, icon: "🍗" },
    { id: 4, name: "Sandwich", price: 60, icon: "🥪" },
    { id: 5, name: "Ice Cream", price: 50, icon: "🍦" }
];

let cart = [];

const discountRate = 0.10;
const gstRate = 0.05;


// ======================================
// 2. SCOPE EXAMPLE
// ======================================

let college = "ABC College";

function scopeExample() {

    var student = "Rahul";

    if (true) {
        let age = 20;
        const course = "CSE";

        console.log(age);
        console.log(course);
    }

    console.log(student);
    console.log(college);
}


// ======================================
// 3. FUNCTIONS
// ======================================

// Function declaration
function add(a, b) {
    return a + b;
}

// Function expression
const subtract = function(a, b) {
    return a - b;
};

// Arrow function
const multiply = (a, b) => a * b;

// Anonymous function
const divide = function(a, b) {
    return a / b;
};

// IIFE
(function() {
    console.log("JavaScript Learning Hub Started!");
})();


// ======================================
// 4. MOUSE EVENTS
// ======================================

document.getElementById("eventDemoButton")
.addEventListener("click", function() {

    document.getElementById("eventDemoOutput").innerHTML =
        "Great! You have successfully triggered a click event.";

});


// Other event examples
document.getElementById("eventDemoButton")
.addEventListener("dblclick", function() {

    console.log("Double click event occurred.");

});

document.getElementById("eventDemoButton")
.addEventListener("mouseover", function() {

    this.style.backgroundColor = "#b7791f";

});

document.getElementById("eventDemoButton")
.addEventListener("mouseout", function() {

    this.style.backgroundColor = "#514b73";

});


// Keyboard event example
document.addEventListener("keydown", function(event) {

    console.log("Key pressed: " + event.key);

});


// Window events
window.addEventListener("load", function() {

    console.log("Page loaded successfully.");

});

window.addEventListener("resize", function() {

    console.log("Window resized.");

});

window.addEventListener("scroll", function() {

    console.log("Page scrolling.");

});


// ======================================
// 5. EVENT HANDLING
// ======================================

// Inline event handling is demonstrated
// by the popup and food menu buttons in HTML.

// DOM event property
const demoButton = document.getElementById("eventDemoButton");

demoButton.onclick = function() {

    console.log("DOM event property executed.");

};


// addEventListener example
function showMessage() {

    console.log("Event listener executed.");

}

demoButton.addEventListener("click", showMessage);


// removeEventListener example
function removeDemoListener() {

    demoButton.removeEventListener("click", showMessage);

    console.log("Event listener removed.");

}


// Programmatically triggering a click
// Example: demoButton.click();

// dispatchEvent example
const sampleEvent = new Event("customExample");

document.addEventListener("customExample", function() {

    console.log("Custom event was triggered.");

});

document.dispatchEvent(sampleEvent);


// CustomEvent example
const foodEvent = new CustomEvent("foodSelected", {

    detail: {
        foodName: "Pizza"
    }

});

document.addEventListener("foodSelected", function(event) {

    console.log("Selected food: " + event.detail.foodName);

});

document.dispatchEvent(foodEvent);


// ======================================
// 6. POPUP BOXES
// ======================================

function showAlert() {

    alert("Welcome to JavaScript Learning Hub!");

}


function showConfirm() {

    let answer = confirm("Do you want to continue?");

    if (answer) {

        document.getElementById("popupOutput").innerHTML =
            "You clicked OK!";

    } else {

        document.getElementById("popupOutput").innerHTML =
            "You clicked Cancel!";

    }

}


function showPrompt() {

    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {

        document.getElementById("popupOutput").innerHTML =
            "Welcome " + name + "!";

    } else {

        document.getElementById("popupOutput").innerHTML =
            "No name entered.";

    }

}


// ======================================
// 7. DISPLAY FOOD ITEMS
// ======================================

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


// ======================================
// 8. ADD TO CART
// ======================================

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


// ======================================
// 9. DISPLAY CART
// ======================================

function displayCart() {

    let cartDiv = document.getElementById("cart");

    cartDiv.innerHTML = "";

    if (cart.length === 0) {

        cartDiv.innerHTML = "Your cart is empty.";

    }

    cart.forEach(function(item) {

        cartDiv.innerHTML += `

            <div class="cart-item">

                <b>${item.name}</b>

                <div>

                    <button onclick="decrease(${item.id})">-</button>

                    ${item.quantity}

                    <button onclick="increase(${item.id})">+</button>

                </div>

                <b>₹${item.price * item.quantity}</b>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    calculateBill();

}


// ======================================
// 10. QUANTITY CONTROLS
// ======================================

function increase(id) {

    let item = cart.find(function(food) {

        return food.id === id;

    });

    item.quantity++;

    displayCart();

}


function decrease(id) {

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


// ======================================
// 11. REMOVE ITEM
// ======================================

function removeItem(id) {

    cart = cart.filter(function(item) {

        return item.id !== id;

    });

    displayCart();

}


// ======================================
// 12. BILL CALCULATION
// ======================================

// Calculate subtotal
function calculateSubtotal() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    return subtotal;

}


// Calculate discount using arrow function
const calculateDiscount = (amount) => {

    return amount * discountRate;

};


// Calculate GST using function expression
const calculateGST = function(amount) {

    return amount * gstRate;

};


// Calculate final bill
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


// ======================================
// 13. PLACE ORDER
// ======================================

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart!");

        return;

    }

    let answer = confirm("Are you sure you want to place the order?");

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
            "Order placed successfully! Customer: " +
            name + " | Total Amount: ₹" + finalAmount;

        // Custom event after placing order
        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {
                customerName: name,
                amount: finalAmount
            }

        });

        document.dispatchEvent(orderEvent);

        cart = [];

        displayCart();

    }

}


// Listen to custom order event
document.addEventListener("orderPlaced", function(event) {

    console.log("Order placed by: " + event.detail.customerName);

    console.log("Total amount: ₹" + event.detail.amount);

});


// ======================================
// 14. INITIALIZE APPLICATION
// ======================================

displayFood();

displayCart();

console.log("Food Menu Application Loaded!");