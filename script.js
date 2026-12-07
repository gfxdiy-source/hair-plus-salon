// open / close menu on mobile
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("show");
});

// booking form - sends the details to the salon on WhatsApp
var form = document.getElementById("booking-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = document.getElementById("name").value;
        var phone = document.getElementById("phone").value;
        var service = document.getElementById("service").value;
        var date = document.getElementById("date").value;
        var msg = document.getElementById("message").value;

        if (phone.length < 10) {
            alert("Please enter a valid phone number");
            return;
        }

        var text = "Hi, I want to book an appointment at Hair Plus Salon.\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Service: " + service + "\n" +
            "Date: " + date + "\n" +
            "Note: " + msg;

        window.open("https://wa.me/919323657662?text=" + encodeURIComponent(text), "_blank");

        document.getElementById("form-msg").innerText = "Thanks " + name + "! WhatsApp will open so you can send your request.";
        form.reset();
    });
}
