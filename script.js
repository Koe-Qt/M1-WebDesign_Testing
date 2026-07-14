// event register

let regForm = document.getElementById("regForm")
regForm.addEventListener("submit", function (e) {
    e.preventDefault()
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let email = document.getElementById("email").value
    let eventSelect = document.getElementById("eventSelect").value
    let fullName = `${firstName} ${lastName}`
    alert(`Registration successful!
Name : ${fullName}
Email : ${email}
Event : ${eventSelect}`)
    regForm.reset()
})

// Checkout
function showForm() {
    document.getElementById("checkoutForm").style.display = "block"
}

function confirmOrder() {
    event.preventDefault()
    let email = document.getElementById('email').value
    let payment = document.getElementById('payment').value
    let coupon = document.getElementById('coupon').value
    if (email == "" || payment == "") {
        alert("Please Fill Your Data!")
    } else {
        alert(`Thank you for your order! We've received your request and will begin preparing it shortly.
Email : ${email}
Payment : ${payment}
Coupon : ${coupon}`)
        document.getElementById("checkoutForm").style.display = "none"
        document.getElementById("cart-body").innerHTML = ""
        document.getElementById("total").textContent = "0"
        sessionStorage.removeItem("cart")
    }
}


