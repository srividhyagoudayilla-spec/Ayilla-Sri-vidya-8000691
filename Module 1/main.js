console.log("Welcome to the Community Portal");

window.addEventListener("load", function () {
    alert("Welcome to the Local Community Event Portal!");

    let savedEvent = localStorage.getItem("preferredEvent");

    if (savedEvent) {
        document.getElementById("eventType").value = savedEvent;
        showFee();
    }
});

document.getElementById("phone").addEventListener("blur", function () {

    let phone = this.value.trim();

    if (phone !== "" && phone.length < 10) {
        alert("Phone number must contain at least 10 digits.");
    }

});

document.getElementById("eventType").addEventListener("change", showFee);

function showFee() {

    let fee = document.getElementById("eventType").value;

    document.getElementById("feeDisplay").innerHTML =
        "Event Registration Fee: ₹" + fee;

}

document.getElementById("feedbackText").addEventListener("keyup", function () {

    document.getElementById("charCount").innerHTML =
        this.value.length;

});

document.getElementById("registrationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name =
        document.querySelector('input[name="name"]').value;

    let email =
        document.querySelector('input[name="email"]').value;

    if (name === "" || email === "") {

        document.getElementById("result").innerHTML =
            "Please fill all required fields.";

        return;
    }

    document.getElementById("result").innerHTML =
        "✅ Registration Successful!";

    alert("Thank you for registering!");

    localStorage.setItem(
        "preferredEvent",
        document.getElementById("eventType").value
    );

});

document.getElementById("clearStorageBtn").addEventListener("click", function () {

    localStorage.clear();
    sessionStorage.clear();

    alert("Preferences Cleared Successfully!");

});

document.getElementById("promoVideo").addEventListener("canplay", function () {

    document.getElementById("videoMessage").innerHTML =
        "🎬 Video Ready To Play";

});

document.getElementById("locationBtn").addEventListener("click", function () {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function (position) {

                document.getElementById("locationResult").innerHTML =
                    "Latitude: " +
                    position.coords.latitude +
                    "<br>Longitude: " +
                    position.coords.longitude;

            },

            function (error) {

                document.getElementById("locationResult").innerHTML =
                    "Location access denied or unavailable.";

            },

            {
                enableHighAccuracy: true,
                timeout: 5000
            }

        );

    } else {

        document.getElementById("locationResult").innerHTML =
            "Geolocation is not supported by this browser.";

    }

});

window.onbeforeunload = function () {

    return "Your form data may not be saved.";

};

const events = [
    "Music Festival",
    "Food Carnival",
    "Sports Meet",
    "Art Exhibition"
];

events.forEach(function (eventName) {
    console.log("Event:", eventName);
});

class EventPortal {

    constructor(name, seats) {
        this.name = name;
        this.seats = seats;
    }

    checkAvailability() {

        if (this.seats > 0) {
            return "Seats Available";
        } else {
            return "Event Full";
        }

    }

}

const sampleEvent =
    new EventPortal("Music Festival", 50);

console.log(sampleEvent.checkAvailability());

console.log(
    Object.entries(sampleEvent)
);