function calculateRange() {

    let battery = Number(document.getElementById("battery").value);
    let vehicleRange = Number(document.getElementById("vehicleRange").value);

    let result = document.getElementById("rangeResult");
    let warning = document.getElementById("ghatWarning");

    if (battery < 0 || battery > 100 || vehicleRange <= 0) {
        result.innerText = "Please enter valid values.";
        warning.style.display = "none";
        return;
    }

    let range = (battery / 100) * vehicleRange;

    result.innerText =
        "Estimated remaining range: " + Math.round(range) + " km";

    if (range < 70) {
        warning.style.display = "block";
    } else {
        warning.style.display = "none";
    }
}


function searchStations() {

    let search =
        document.getElementById("searchStation").value.toLowerCase();

    let stations =
        document.querySelectorAll(".station-card");

    stations.forEach(function(station) {

        let name =
            station.getAttribute("data-name").toLowerCase();

        if (name.includes(search)) {
            station.style.display = "block";
        } else {
            station.style.display = "none";
        }

    });
}


function filterStations(type) {

    let stations =
        document.querySelectorAll(".station-card");

    stations.forEach(function(station) {

        let stationType =
            station.getAttribute("data-type");

        let available =
            station.getAttribute("data-available");

        if (type === "all") {
            station.style.display = "block";
        }

        else if (type === "available" && available === "yes") {
            station.style.display = "block";
        }

        else if (type === stationType) {
            station.style.display = "block";
        }

        else {
            station.style.display = "none";
        }

    });
}


function getStationName() {

    let params =
        new URLSearchParams(window.location.search);

    return params.get("station") || "Green Charge Adyar";
}


if (document.getElementById("selectedStation")) {

    document.getElementById("selectedStation").innerText =
        getStationName();

}


if (document.getElementById("stationName")) {

    document.getElementById("stationName").innerText =
        getStationName();

}


let bookingForm =
    document.getElementById("bookingForm");


if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name =
            document.getElementById("userName").value;

        let carNumber =
            document.getElementById("carNumber").value;

        let vehicle =
            document.getElementById("vehicleModel").value;

        let date =
            document.getElementById("bookingDate").value;

        let time =
            document.getElementById("bookingTime").value;

        let message =
            document.getElementById("bookingMessage");

        let card =
            document.getElementById("bookingCard");


        if (name === "" ||
            carNumber === "" ||
            vehicle === "" ||
            date === "" ||
            time === "") {

            message.innerText =
                "Please fill all the details.";

            message.style.color = "red";

            return;
        }


        let booking = {

            id: "EV" +
                Math.floor(1000 + Math.random() * 9000),

            name: name,

            carNumber: carNumber,

            vehicle: vehicle,

            station: getStationName(),

            date: date,

            time: time,

            status: "CONFIRMED"

        };


        localStorage.setItem(
            "evBooking",
            JSON.stringify(booking)
        );


        message.innerText =
            "✅ Booking confirmed successfully!";

        message.style.color = "green";


        card.innerHTML =

            "<div class='booking-card'>" +

            "<h3>Booking Confirmed ✓</h3>" +

            "<p><b>Booking ID:</b> " +
            booking.id + "</p>" +

            "<p><b>Name:</b> " +
            booking.name + "</p>" +

            "<p><b>Car:</b> " +
            booking.carNumber + "</p>" +

            "<p><b>Vehicle:</b> " +
            booking.vehicle + "</p>" +

            "<p><b>Station:</b> " +
            booking.station + "</p>" +

            "<p><b>Date:</b> " +
            booking.date + "</p>" +

            "<p><b>Time:</b> " +
            booking.time + "</p>" +

            "<p><b>Status:</b> " +
            "<span class='available'>CONFIRMED</span></p>" +

            "</div>";


        bookingForm.reset();

    });

}


function displayBooking() {

    let list =
        document.getElementById("bookingList");

    if (!list) {
        return;
    }

    let data =
        localStorage.getItem("evBooking");


    if (!data) {

        list.innerHTML =
            "<p>No bookings yet.</p>";

        return;
    }


    let booking =
        JSON.parse(data);


    list.innerHTML =

        "<div class='booking-card'>" +

        "<h3>" +
        booking.station +
        "</h3>" +

        "<p><b>Booking ID:</b> " +
        booking.id +
        "</p>" +

        "<p><b>Name:</b> " +
        booking.name +
        "</p>" +

        "<p><b>Vehicle:</b> " +
        booking.vehicle +
        "</p>" +

        "<p><b>Car Number:</b> " +
        booking.carNumber +
        "</p>" +

        "<p><b>Date:</b> " +
        booking.date +
        "</p>" +

        "<p><b>Time:</b> " +
        booking.time +
        "</p>" +

        "<p><b>Status:</b> " +
        "<span class='available'>" +
        booking.status +
        "</span></p>" +

        "<button onclick='cancelBooking()'>" +
        "Cancel Booking" +
        "</button>" +

        "</div>";

}


function cancelBooking() {

    let data =
        localStorage.getItem("evBooking");

    if (!data) {
        return;
    }

    let booking =
        JSON.parse(data);

    booking.status = "CANCELLED";

    localStorage.setItem(
        "evBooking",
        JSON.stringify(booking)
    );

    displayBooking();

}


displayBooking();


function displayStationBooking() {

    let list =
        document.getElementById("stationBookingList");

    if (!list) {
        return;
    }

    let data =
        localStorage.getItem("evBooking");


    if (!data) {

        list.innerHTML =
            "<p>No bookings yet.</p>";

        return;
    }


    let booking =
        JSON.parse(data);


    list.innerHTML =

        "<div class='booking-card'>" +

        "<h3>Booking " +
        booking.id +
        "</h3>" +

        "<p><b>Name:</b> " +
        booking.name +
        "</p>" +

        "<p><b>Car Number:</b> " +
        booking.carNumber +
        "</p>" +

        "<p><b>Vehicle:</b> " +
        booking.vehicle +
        "</p>" +

        "<p><b>Date:</b> " +
        booking.date +
        "</p>" +

        "<p><b>Time:</b> " +
        booking.time +
        "</p>" +

        "<p><b>Status:</b> " +
        booking.status +
        "</p>" +

        "</div>";

}


displayStationBooking();