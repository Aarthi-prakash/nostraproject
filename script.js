
/* THREE IMAGE SLIDER */

var slides = document.querySelectorAll(".slide")
var dots = document.querySelectorAll(".dot")

var currentIndex = 0

function showSlide(index) {

    slides.forEach(function(slide) {
        slide.classList.remove("active")
    })

    dots.forEach(function(dot) {
        dot.classList.remove("active-dot")
    })

    slides[index].classList.add("active")
    dots[index].classList.add("active-dot")

}

function changeSlide(direction) {

    currentIndex = currentIndex + direction

    if (currentIndex >= slides.length) {
        currentIndex = 0
    }

    if (currentIndex < 0) {
        currentIndex = slides.length - 1
    }

    showSlide(currentIndex)

}

function currentSlide(index) {
    currentIndex = index
    showSlide(currentIndex)
}

// Automatic sliding every 4 seconds

setInterval(function() {
    changeSlide(1)
}, 4000)


/* SHOPPING CART */

var cart = []

function addToCart(name, price) {

    var existingItem = cart.find(function(item) {
        return item.name === name
    })

    if (existingItem) {
        existingItem.quantity++
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        })
    }

    displayCart()

    alert(name + " added to cart!")
}

function displayCart() {

    var cartItems = document.getElementById("cartItems")
    var cartCount = document.getElementById("cartCount")
    var cartTotal = document.getElementById("cartTotal")

    cartItems.innerHTML = ""

    var count = 0
    var total = 0

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>"
    }

    cart.forEach(function(item, index) {

        count = count + item.quantity
        total = total + item.price * item.quantity

        var div = document.createElement("div")

        div.className = "cart-item"

        div.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price}</span>
            <span>Qty: ${item.quantity}</span>
            <button onclick="removeItem(${index})">Remove</button>
        `

        cartItems.append(div)

    })

    cartCount.textContent = count
    cartTotal.textContent = total

}

function removeItem(index) {

    cart.splice(index, 1)

    displayCart()

}

function toggleCart() {

    document.getElementById("cartSection")
        .classList.toggle("show")

}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!")
        return
    }

    alert("Thank you! Your demo order has been placed.")

    cart = []

    displayCart()

}


/* CONTACT FORM */

var contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", function(event) {

    event.preventDefault()

    var name = document.getElementById("customerName").value

    var email = document.getElementById("customerEmail").value

    var phone = document.getElementById("customerPhone").value

    var message = document.getElementById("customerMessage").value

    if (
        name.trim() === "" ||
        email.trim() === "" ||
        phone.trim() === "" ||
        message.trim() === ""
    ) {
        alert("Please fill all the fields!")
        return
    }

    document.getElementById("successMessage").textContent =
        "Thank you " + name + "! Your message has been received."

    contactForm.reset()

})
