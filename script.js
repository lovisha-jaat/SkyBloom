const searchInput = document.getElementById("search-input");
const errormsg = document.getElementById("error-msg");
const currTemp = document.getElementById("curr-temp");
const locationName = document.getElementById("location-name");
const humidityValue = document.getElementById("humidity-value");
const windValue = document.getElementById("wind-value");
const uvValue = document.getElementById("uv-value");
const todayContainer = document.getElementById("today-container");
const currRain = document.getElementById("curr-rain");
const errorMsg = document.getElementById("error-msg");
const background = document.getElementById("background");
const backgroundSource = background.querySelector("source");
const quote = document.getElementById("last-quote");
const todaybox = document.querySelector(".today-temp");
const todayQuote = document.getElementById("today-quote");

function getCurrentWheather() {

    console.log("Function started");

   let locationWatchId =  navigator.geolocation.watchPosition(

        (position) => {
            console.log("Location successfully received");

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            navigator.geolocation.clearWatch(locationWatchId);
            locationWatchId = null;

            getWheather(latitude, longitude);
            getLocation(latitude, longitude);
        },

        (error) => {
            console.log("Location error:", error.code, error.message);

            if (error.code === 1) {
                locationName.innerHTML = "Please allow location access.";
            }
            else if (error.code === 2) {
                locationName.innerHTML = "Please turn on your device location.";
            }
            else if (error.code === 3) {
                locationName.innerHTML = "Unable to detect location. Please wait...";
            }

        },
        {
            enableHighAccuracy : true,
            maximumAge : 0,
            timeout : 15000
        }
    );
       
}

//This gives the name of the current location with longitude and latitude
async function getLocation(lati, longi) {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lati}&lon=${longi}&format=json`);
    const data = await response.json();
    console.log(data);
    //Check if the location is country ,state or district snd then give all its addess according to that
    const location = [data.address.country, data.address.state, data.address.state_district].filter(Boolean);
    locationName.innerHTML = location.join(", ");
}

//Give temperature and other information
async function getWheather(lati, longi) {
    try {
        const temp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lati}&longitude=${longi}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,rain,wind_speed_10m,uv_index,is_day&hourly=temperature_2m,precipitation_probability,rain,weather_code,uv_index,is_day&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`);
        if (!temp.ok) {
            throw new Error("Error in fetching the wheather the data");
        }

        //Get the data from the API
        const data = await temp.json();
        console.log(data);

        //Display the information of wheather on the page
        currTemp.innerHTML = data.current.temperature_2m + "℃";
        humidityValue.innerHTML = data.current.relative_humidity_2m + "%";
        windValue.innerHTML = data.current.wind_speed_10m + "km/h";
        uvValue.innerHTML = data.current.uv_index;
        const currIndex = data.hourly.time.findIndex(t => t.slice(0, 13) === data.current.time.slice(0, 13));
        if (currIndex !== -1) {
            currRain.innerHTML =
                "💧 " + data.hourly.precipitation_probability[currIndex] + "%";
        }
        const currentRainVal = currIndex !== -1
            ? data.hourly.precipitation_probability[currIndex]
            : 0;
        //All current information for changing the emojiis and the background
        const currentTemp = data.current.temperature_2m;
        const currWheatherCode = data.current.weather_code;
        const currWindSpeed = data.current.wind_speed_10m;
        const currentIsDay = data.current.is_day;

        // Hourly data
        const wheatherCode = data.hourly.weather_code;
        const temperature = data.hourly.temperature_2m;
        const time = data.hourly.time;

        //Current time for starting the loop
        let startIndex = time.findIndex(t => t >= data.current.time);
        const rain = data.hourly.precipitation_probability;
        const isDay = data.hourly.is_day;
        todayContainer.innerHTML = "";

        //Display the hourly data
        for (let i = startIndex; i < startIndex + 6 && i < time.length; i++) {
            const hour = Number(time[i].split("T")[1].split(":")[0]);
            const date = new Date(2000, 0, 1, hour);
            const timeformat = date.toLocaleTimeString("en-US", {
                hour: "numeric",
                hour12: true
            });
            const card = `<div class="today-temp">
                    <p class="temp">${temperature[i]}℃</p>
                   <p class="emoji">${wheatherEmoji(wheatherCode[i], isDay[i])}</p>
                    <p class="time">${timeformat}</p>
                    <p class="rain-percent">💧 ${rain[i]}%</p>
                </div>`;

            todayContainer.innerHTML += card;

        }
        todayContainer.innerHTML += `<div class="today-temp">
                    <button class="btn-more" id="more">Learn more →</button>
                </div>`;



        //clicking on learn more button
        const learnMore = document.getElementById("more");

        learnMore.addEventListener("click", (event) => {
            learnmore(temperature, time, startIndex, wheatherCode, isDay, rain);
        });
        changeBackground(currentTemp, currentRainVal, currWindSpeed);
    } catch (error) {
        console.log("Actual error:", error);
        console.log("Error message:", error.message);
    }
}


//This function executes when click on learn more
function learnmore(temperature, time, startIndex, wheatherCode, isDay, rain) {
    todayContainer.innerHTML = `<div class="today-temp">
                    <button id="back">Go to back</button>
                </div>`;
    for (let i = startIndex + 6; i < startIndex + 12; i++) {
        const hour = Number(time[i].split("T")[1].split(":")[0]);
        const date = new Date(2000, 0, 1, hour);
        const timeformat = date.toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true
        });
        const card = `<div class="today-temp">
                    <p class="temp">${temperature[i]}℃</p>
                     <p class="emoji">${wheatherEmoji(wheatherCode[i], isDay[i])}</p>
                    <p class="time">${timeformat}</p>
                    <p class="rain-percent">💧 ${rain[i]}%</p>
                </div>`;

        todayContainer.innerHTML += card;

    }
    // Then clicking on go to back button
    const back = document.getElementById("back");
    back.addEventListener("click", (event) => {
        goBack(temperature, time, startIndex, wheatherCode, isDay, rain);
    });
}



//This function run when click on go to back
function goBack(temperature, time, startIndex, wheatherCode, isDay, rain) {
    todayContainer.innerHTML = "";
    for (let i = startIndex; i < startIndex + 6; i++) {
        const hour = Number(time[i].split("T")[1].split(":")[0]);
        const date = new Date(2000, 0, 1, hour);
        const timeformat = date.toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true
        });
        const card = `<div class="today-temp">
                    <p class="temp">${temperature[i]}℃</p>
                     <p class="emoji">${wheatherEmoji(wheatherCode[i], isDay[i])}</p>
                    <p class="time">${timeformat}</p>
                    <p class="rain-percent">💧 ${rain[i]}%</p>
                </div>`;

        todayContainer.innerHTML += card;

    }
    todayContainer.innerHTML += `<div class="today-temp">
                    <button class="btn-more" id="more">Learn more →</button>
                </div>`;
    const learnMore = document.getElementById("more");
    learnMore.addEventListener("click", (event) => {
        learnmore(temperature, time, startIndex, wheatherCode, isDay, rain);
    });


}




//Search for location
searchInput.addEventListener("keydown", (event) => {
    errorMsg.innerHTML = "";
    if (event.key == "Enter") {
        event.preventDefault();

        const city = searchInput.value.trim();
        if (city) {
            getlatitude(city);
            searchInput.value = "";
        }


    }
});


//Get the longitude and latitude of the searched location
let lati;
let longi;
async function getlatitude(city) {
    try {
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en`
        );
        if (!response.ok) {
            throw new Error("Error in fecthing the data");
        }
        const data = await response.json();
        if (!data.results || data.results.length === 0) {
            throw new Error("Location does not found");
        }
        console.log(data);
        lati = data.results[0].latitude;
        longi = data.results[0].longitude;
        await getWheather(lati, longi);
        await getLocation(lati, longi);



    } catch (error) {
        errorMsg.innerHTML = "<i>Location does not exist</i>";
        setTimeout(() => {
            errorMsg.innerHTML = "";
        }, 4000)
        console.log("Error in fetching the data");
    }

}

//Change background And also change quote accroding to the wheather
function changeBackground(temperature, currentRainVal, currWindSpeed) {

    if (currentRainVal >= 60) {
        //Main quote 
        todayQuote.innerText = "It's a Rainy Day Today! 🌧️";
        document.body.classList.remove("cold-theme");
        //Addtional quote 
        quote.innerText = "🌧️ Let the rain wash away yesterday and bring new beginnings. 🌧️";
        backgroundSource.src = "videos/rainy.mp4";
    }
    else if (currWindSpeed >= 30) {
        todayQuote.innerText = "Today is a Very Windy Day! 🍃";
        quote.innerText = "🍃 Dance with the wind and let life flow naturally. 🍃";
        document.body.classList.add("cold-theme");
        todaybox.style.border = "1px solid rgba(43, 35, 35, 0.6) !important;"
        backgroundSource.src = "videos/wind.mp4";
    }
    else if (temperature < 10) {
        todayQuote.innerText = "Today is So Cold! ☃️";
        backgroundSource.src = "videos/snow.mp4";
        document.body.classList.add("cold-theme");
        quote.innerText = "🌼 Winter isn't a season, it's a celebration. 🌼";
        todaybox.style.border = "1px solid rgba(43, 35, 35, 0.6) !important;"
    }
    else if (temperature < 20) {
        todayQuote.innerText = "Today is Quite a Chilly Day! 🌥️"
        quote.innerText = "☁️ Even behind the clouds, the sun is always shining. ☁️";
        document.body.classList.remove("cold-theme");
        backgroundSource.src = "videos/cloudy.mp4";
    }
    else if (temperature < 30) {
        todayQuote.innerText = "The Sun is Shining Bright Today! ☀️";
        quote.innerText = "🌻 Keep your face towards the sunshine and let happiness bloom. 🌻";
        document.body.classList.remove("cold-theme");
        backgroundSource.src = "videos/sunny.mp4";
    }
    else {
        todayQuote.innerText = "It's an Extremely Hot Day Today! 🔥";
        quote.innerText = "🌞 Let your inner sunshine shine brighter than the summer heat. 🌞";
        document.body.classList.remove("cold-theme");
        backgroundSource.src = "videos/sunny.mp4";
    }

    background.load();
    background.play().catch(error => console.log(error));
}


//Function for changing the emoji for the hourly wheather
function wheatherEmoji(code, isDay) {

    if (code === 0) {
        return isDay === 1 ? "☀️" : "🌙";
    }
    else if (code === 1) {
        return isDay === 1 ? "🌤️" : "🌙";
    }
    else if (code === 2) {
        return isDay === 1 ? "⛅" : "☁️";
    }
    else if (code === 3) {
        return "☁️";
    }
    else if (code >= 45 && code <= 48) {
        return "🌫️";
    }
    else if (code >= 51 && code <= 67) {
        return "🌧️";
    }
    else if (code >= 71 && code <= 77) {
        return "❄️";
    }
    else if (code >= 80 && code <= 82) {
        return "🌦️";
    }
    else if (code >= 85 && code <= 86) {
        return "🌨️";
    }
    else if (code >= 95 && code <= 99) {
        return "⛈️";
    }
    else {
        return "🌡️";
    }
}

// This calls to get the longitude and latitude of the current location
getCurrentWheather();


