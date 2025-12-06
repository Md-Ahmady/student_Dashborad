var x = document.getElementById("login");
var y = document.getElementById("register");
var z = document.getElementById("btn");

// Toggle forms
function register() { x.style.left="-400px"; y.style.left="50px"; z.style.left="110px"; }
function login() { x.style.left="50px"; y.style.left="450px"; z.style.left="0"; }

// Show Login
function openLogin() {
    closeAll();
    document.getElementById("login-form").style.display="block";
    document.getElementById("overlay").style.display="block";
}

// Show Contact
function openContact() {
    closeAll();
    document.getElementById("contact-form").style.display="block";
    document.getElementById("overlay").style.display="block";
}

// Close all popups
function closeAll() {
    document.getElementById("login-form").style.display="none";
    document.getElementById("contact-form").style.display="none";
    document.getElementById("overlay").style.display="none";
}

// Login submit
document.getElementById("login").addEventListener("submit", function(e){
    e.preventDefault();
    closeAll();
    window.location.href="dashboard.html";
});

// Register submit
document.getElementById("register").addEventListener("submit", function(e){
    e.preventDefault();
    let firstName = document.querySelector("#register input[placeholder='First Name']").value;
    let lastName = document.querySelector("#register input[placeholder='Last Name']").value;
    let email = document.querySelector("#register input[placeholder='Email Id']").value;
    alert(`Registered Successfully!\nName: ${firstName} ${lastName}\nEmail: ${email}`);
    document.getElementById("register").reset();
    login();
});

// Contact submit
document.getElementById("contact").addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.querySelector("#contact input[placeholder='Your Name']").value;
    let email = document.querySelector("#contact input[placeholder='Your Email']").value;
    let message = document.querySelector("#contact textarea").value;
    alert(`Thank you ${name}!\nWe received your message:\n"${message}"\nWe will contact you at ${email}.`);
    document.getElementById("contact").reset();
    closeAll();
});
