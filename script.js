/* =================================
   CAMPUS CANTEEN APPLICATION
================================= */

// Variables and Scope

const canteenName = "Campus Canteen";
const gstRate = 5;

var welcomeMessage = "Welcome to our canteen!";
let cart = [];

console.log(canteenName);
console.log(welcomeMessage);
console.log("GST Rate:", gstRate);


// Global Scope

const collegeName = "RGUKT";

function displayCollege() {
    console.log("College:", collegeName);
}

displayCollege();


// Function Scope

function calculateExample() {
    let amount = 500;
    console.log("Example Amount:", amount);
}

calculateExample();


// Block Scope

if (true) {
    let discountAmount = 50;
    const taxAmount = 25;

    console.log("Discount:", discountAmount);
    console.log("Tax:", taxAmount);
}


// Lexical Scope

function shoppingDetails() {

    let total = 500;

    function showTotal() {
        console.log("Shopping Total:", total);
    }

    showTotal();
}

shoppingDetails();


// =================================
// FUNCTIONS
// =================================


// Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}


// Function Expression

const calculateGST = function(amount) {
    return amount * gstRate / 100;
};


// Arrow Function

const calculateDiscount = (amount) => {
    return amount * 0.10;
};


// Function with Parameters

function addFood(item, quantity) {
    console.log(item, quantity);
}


// Function without Parameters

function welcome() {
    console.log("Welcome to Campus Canteen!");
}

welcome();


// Function without Return Value

function showMessage() {
    console.log("Thank you for visiting!");
}


// IIFE

(function() {
    console.log("Campus Canteen Application Started");
})();


// =================================
// SELECT HTML ELEMENTS
// =================================

const cartItems = document.getElementById("cartItems");
const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");


// =================================
// ADD ITEMS TO CART
// =================================

const addButtons = document.querySelectorAll(".add-button");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        let existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        // Custom event
        const cartEvent = new Event("itemAdded");
        cartItems.dispatchEvent(cartEvent);

    });

});


// Listen for Custom Cart Event

cartItems.addEventListener("itemAdded", function() {
    console.log("Cart updated successfully!");
});


// =================================
// UPDATE SHOPPING CART
// =================================

function updateCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add some delicious food!</p>';

    }

    cart.forEach(function(item, index) {

        let itemTotal = calculateTotal(
            item.price,
            item.quantity
        );

        subtotal = subtotal + itemTotal;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>
                <h4>${item.name}</h4>

                <p>₹${item.price} × ${item.quantity}</p>

                <button class="remove-button"
                    data-index="${index}">
                    Remove Item
                </button>
            </div>

            <div class="quantity-controls">

                <button class="decrease"
                    data-index="${index}">−</button>

                <span>${item.quantity}</span>

                <button class="increase"
                    data-index="${index}">+</button>

            </div>

            <strong>₹${itemTotal}</strong>

        `;

        cartItems.appendChild(div);

    });


    // Update Bill

    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let total = subtotal + gst - discount;

    subtotalElement.textContent = "₹" + subtotal.toFixed(2);

    gstElement.textContent = "₹" + gst.toFixed(2);

    discountElement.textContent = "₹" + discount.toFixed(2);

    totalElement.textContent = "₹" + total.toFixed(2);

}


// =================================
// INCREASE AND DECREASE QUANTITY
// =================================

cartItems.addEventListener("click", function(event) {

    let index = event.target.dataset.index;

    if (event.target.classList.contains("increase")) {

        cart[index].quantity++;

    }

    if (event.target.classList.contains("decrease")) {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    if (event.target.classList.contains("remove-button")) {

        cart.splice(index, 1);

    }

    updateCart();

});


// =================================
// SEARCH FOOD ITEMS
// =================================

// Input Event

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let foodCards = document.querySelectorAll(".food-card");

    let found = false;

    foodCards.forEach(function(card) {

        let foodName = card.querySelector("h3").textContent.toLowerCase();

        if (foodName.includes(searchValue)) {

            card.style.display = "block";
            found = true;

        } else {

            card.style.display = "none";

        }

    });

    noResults.hidden = found;

});


// Keyup Event

searchInput.addEventListener("keyup", function() {

    console.log("Search:", searchInput.value);

});


// =================================
// MOUSE EVENTS
// =================================

const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(function(card) {

    // Mouseover Event

    card.addEventListener("mouseover", function() {
        card.style.border = "2px solid #ef7135";
    });

    // Mouseout Event

    card.addEventListener("mouseout", function() {
        card.style.border = "none";
    });

    // Double Click Event

    card.addEventListener("dblclick", function() {

        let foodName = card.querySelector("h3").textContent;

        alert("You selected " + foodName);

    });

});


// =================================
// KEYBOARD EVENT
// =================================

document.addEventListener("keydown", function(event) {

    console.log("Key Pressed:", event.key);

});


// =================================
// EVENT HANDLING METHODS
// =================================


// Inline Event Handling

function inlineMessage() {
    console.log("Inline event executed!");
}


// DOM Event Property

const checkoutButton = document.getElementById("checkoutBtn");


// =================================
// ADD EVENT LISTENER
// =================================

function eventMessage() {

    console.log("Event listener is working!");

}

checkoutButton.addEventListener("mouseenter", eventMessage);


// =================================
// REMOVE EVENT LISTENER
// =================================

// The mouseenter event can be removed
// when the checkout button is clicked.

function removeEvent() {

    checkoutButton.removeEventListener(
        "mouseenter",
        eventMessage
    );

    console.log("Event listener removed!");

}

checkoutButton.addEventListener("click", removeEvent);


// =================================
// PROGRAMMATIC EVENT TRIGGER
// =================================

// Auto Add to Cart using click()

function autoAddFood() {

    let firstButton = document.querySelector(".add-button");

    firstButton.click();

    console.log("Food added automatically!");

}


// Trigger an event using dispatchEvent()

function triggerCustomEvent() {

    const customEvent = new Event("itemAdded");

    cartItems.dispatchEvent(customEvent);

    alert("Custom cart event triggered!");

}


// Custom Event after placing order

document.addEventListener("orderPlaced", function(event) {

    console.log("Order Details:", event.detail);

});


// =================================
// 1. VARIABLES AND DATA TYPES
// =================================

let studentName = "Madhavi";
let age = 20;
let isStudent = true;

const collegeName = "RGUKT";

function displayVariables() {
    document.getElementById("lab-output").innerHTML =
        "Name: " + studentName +
        "<br>Age: " + age +
        "<br>Student: " + isStudent +
        "<br>College: " + collegeName;
}


// =================================
// 2. OPERATORS
// =================================

function calculateBill() {
    let price = 100;
    let quantity = 2;

    let total = price * quantity;

    document.getElementById("lab-output").innerHTML =
        "Price: ₹" + price +
        "<br>Quantity: " + quantity +
        "<br>Total Bill: ₹" + total;
}


// =================================
// 3. SCOPE OF VARIABLES
// =================================

let globalMessage = "This is a global variable";

function displayScope() {

    let localMessage = "This is a local variable";

    document.getElementById("lab-output").innerHTML =
        globalMessage + "<br>" + localMessage;
}


// =================================
// 4. FUNCTIONS
// =================================

// Function without parameters
function simpleFunction() {
    document.getElementById("lab-output").innerHTML =
        "Welcome to BiteBliss!";
}


// Function with parameters
function addNumbers(a, b) {
    return a + b;
}

function parameterFunction() {
    let result = addNumbers(10, 20);

    document.getElementById("lab-output").innerHTML =
        "Addition Result: " + result;
}


// Anonymous function
let greet = function() {
    document.getElementById("lab-output").innerHTML =
        "Hello! Enjoy your food.";
};


// Arrow function
let multiply = (a, b) => a * b;

function arrowFunction() {
    document.getElementById("lab-output").innerHTML =
        "Multiplication Result: " + multiply(5, 4);
};


// =================================
// 5. ARRAYS
// =================================

function displayFoodItems() {

    let foods = [
        "Pizza",
        "Burger",
        "Biryani",
        "Sandwich"
    ];

    document.getElementById("lab-output").innerHTML =
        "Food Items: " + foods.join(", ");
}


// =================================
// 6. OBJECTS
// =================================

function displayFoodObject() {

    let food = {
        name: "Veg Fried Rice",
        price: 80,
        category: "Main Course"
    };

    document.getElementById("lab-output").innerHTML =
        "Food Name: " + food.name +
        "<br>Price: ₹" + food.price +
        "<br>Category: " + food.category;
}


// =================================
// 7. ALERT BOX
// =================================

function showAlert() {
    alert("Welcome to BiteBliss!");
}


// =================================
// 8. CONFIRM BOX
// =================================

function confirmOrder() {

    let result = confirm("Do you want to confirm your order?");

    if (result == true) {
        document.getElementById("lab-output").innerHTML =
            "Your order is confirmed!";
    } else {
        document.getElementById("lab-output").innerHTML =
            "Order confirmation cancelled.";
    }
}


// =================================
// 9. PROMPT BOX
// =================================

function getCustomerName() {

    let name = prompt("Enter your name:");

    if (name != null && name != "") {
        document.getElementById("lab-output").innerHTML =
            "Welcome " + name + "!";
    }
}


// =================================
// 10. EVENT HANDLING
// =================================

function triggerEvent() {

    document.getElementById("lab-output").innerHTML =
        "Button click event executed!";
}


// =================================
// 11. CUSTOM EVENT
// =================================

function generateCustomEvent() {

    let event = new CustomEvent("foodEvent");

    document.dispatchEvent(event);
}

document.addEventListener("foodEvent", function() {

    document.getElementById("lab-output").innerHTML =
        "Custom event executed successfully!";

});


// =================================
// 12. ADD EVENT LISTENER
// =================================

function autoAddFood() {

    document.getElementById("lab-output").innerHTML =
        "Add event listener executed!";
}

let autoButton = document.getElementById("autoAddButton");

if (autoButton) {
    autoButton.addEventListener("click", autoAddFood);
}


// =================================
// 13. REMOVE EVENT LISTENER
// =================================

function removeFoodEvent() {

    document.getElementById("lab-output").innerHTML =
        "Event listener removed successfully!";
}

let removeButton = document.getElementById("removeEventButton");

if (removeButton) {

    removeButton.addEventListener("click", removeFoodEvent);

    removeButton.addEventListener("click", function() {

        removeButton.removeEventListener("click", removeFoodEvent);

        removeButton.disabled = true;
        removeButton.innerHTML = "Event Removed";

    });
}