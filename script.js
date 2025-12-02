function subscribe() {
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg");

    if (email === "") {
        msg.style.color = "red";
        msg.innerHTML = "Please enter an email!";
    } else {
        msg.style.color = "green";
        msg.innerHTML = "Thank you for subscribing!";
    }
}
