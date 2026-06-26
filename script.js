
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
    }
});


function showWelcome() {
    alert("Welcome to Wanderly Tourism Guide!");
}


function darkMode() {
    let isDark = document.body.classList.toggle("dark");
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}


function searchCity() {
    let query = document.getElementById("search").value.toLowerCase().trim();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let city = card.id.toLowerCase();
        if (city.includes(query)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


function topPage() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function calculateBudget() {
    let days = document.getElementById("days").value;
    let daily = document.getElementById("daily").value;
    let total = days * daily;

    document.getElementById("result").innerHTML = "Total Budget: $" + total;
}

function suggestDestination() {
    let places = [
        {name: "palw", image: "palw.jpg"},
        {name: "Dubai", image: "dubi1.jpg"},
        {name: "Bangkok", image: "bangkok.jpg"},
        {name: "roma", image: "roma1.jpg"},
        {name: "Santorini", image: "santo.jpg"},
        {name: "London", image: "lon1.jpg"},
        {name: "Egypt", image: "egypt.jpg"},
        {name: "barcelona", image: "bar2.jpg"},
        {name: "barcelona", image: "bar2.jpg"},
        {name: "Maldives", image: "maldif1.jpg"},
        {name: "peijing", image: "peijing.jpg"}
    ];

    let random = Math.floor(Math.random() * places.length);

    document.getElementById("destination").innerHTML = places[random].name;
    document.getElementById("cityImage").src = places[random].image;
}
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("success-message").style.display = "block";

    this.reset();

});