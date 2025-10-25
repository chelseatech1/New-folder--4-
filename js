// Simple email validation & thank-you popup
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.querySelector("input").value;
    if (email.trim() !== "") {
        alert(`Thank you for subscribing, ${email}! 💎`);
        this.reset();
    }
});