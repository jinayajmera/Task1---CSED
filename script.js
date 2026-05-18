function changeColor() {
    document.body.style.backgroundColor = "#cf7d7d";
}

function showMessage() {
    document.getElementById("message").innerHTML =
        "Welcome to my First Task - creating personal webpage !";
}

function showDateTime() {
    let current = new Date();

    document.getElementById("datetime").innerHTML =
        current;
}

function toggleContent() {

    let section = document.getElementById("hobbySection");

    if (section.style.display === "none") {
        section.style.display = "block";
    }

    else {
        section.style.display = "none";
    }
}

function showCSEDLove() {

    document.getElementById("csedMessage").innerHTML =
        "❤️ " +
        "<span style='color:red;'>C</span>" +
        "<span style='color:orange;'>S</span>" +
        "<span style='color:green;'>E</span>" +
        "<span style='color:blue;'>D</span>" +
        " ❤️";
}
