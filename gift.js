document.addEventListener("DOMContentLoaded", function () {

    const envelope = document.getElementById("envelope");
    const button = document.getElementById("openBtn");

    button.addEventListener("click", function () {

        envelope.classList.toggle("open");

        if (envelope.classList.contains("open")) {

            button.innerHTML = "❤️ Close Surprise";

        } else {

            button.innerHTML = "💗 Open Your Surprise";

        }

    });
    setInterval(function(){document.getElementById ("timer").innerText = new Date().toLocaleTimeString();}, 1000);
});