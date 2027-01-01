// toggle millisecond
let millisecond = false

function toggleMilliseconds() {
    var checkBox = document.getElementById("millisecondCheck");

    if (checkBox.checked == true) {
        millisecond = true;
    } else {
        millisecond = false;
    }
} 

// toggle dark mode
function toggleStyle() {
    var button = document.getElementById("toggleMode");
    document.body.classList.toggle("dark-mode");

    if (button.innerHTML == "🌙") {
        button.innerHTML = "☀️";
    } else {
        button.innerHTML = "🌙";
    }
}

// date and time
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]; // weird day order

const timeHeader = document.getElementById("currentTime");
const dateHeader = document.getElementById("currentDate");

setInterval(function updateDateAndTime() {
    const d = new Date();
    const time = d.getHours() + ":" + ((d.getMinutes().toString().length < 2) ? "0" + d.getMinutes() : d.getMinutes()) + ":" + ((d.getSeconds().toString().length < 2) ? "0" + d.getSeconds() : d.getSeconds()) 
    + ((millisecond) ? ":" + ((d.getMilliseconds().toString().length < 2) ? "00" + d.getMilliseconds() : (d.getMilliseconds().toString().length < 3) ? "0" + d.getMilliseconds() : d.getMilliseconds()) : "");
    const date = weekdays[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();

    timeHeader.innerText = time;
    dateHeader.innerText = date;
    document.title = "Information for " + date;
}, 10);

// getting weather information
let lon;
let lat;
let temp = document.getElementById("temperature");
let description = document.getElementById("description");
let sunrise = document.getElementById("sunrise");
let sunset = document.getElementById("sunset");
let loc = document.getElementById("location");
const kelvin = 273;

window.addEventListener("load", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            lon = position.coords.longitude;
            lat = position.coords.latitude;
            console.log(lon);
            console.log(lat);

            // API KEY
            const api = "13cb95ce1123ba3f79df1536cb4151fb";

            // api url
            const base = "https://api.openweathermap.org/data/2.5/weather?lat=" + lat + "&lon=" + lon + "&appid=" + api;

            fetch(base)
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                console.log(data);
                // displaying found data if it is found/allowed
                temp.innerText = 
                    Math.floor(data.main.temp - kelvin) + "°C";
                description.innerText = data.weather[0].description;

                let riseDate = new Date(data.sys.sunrise * 1000);
                sunrise.innerText = "⬆ " + riseDate.getHours() + ":" + ((riseDate.getMinutes().toString().length < 2) ? "0" + riseDate.getMinutes() : riseDate.getMinutes());

                let setDate = new Date(data.sys.sunset * 1000);
                sunset.innerText = "⬇ " + setDate.getHours() + ":" + ((setDate.getMinutes().toString().length < 2) ? "0" + setDate.getMinutes() : setDate.getMinutes());

                loc.innerText = data.name + ", " + data.sys.country;
            });
        });
    }
})