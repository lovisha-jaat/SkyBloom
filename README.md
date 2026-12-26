# 🌤️ SkyBloom – Weather Forecast Website

SkyBloom is a weather forecast website built as a **frontend practice project** using HTML, CSS, and JavaScript.

The purpose of this project was to strengthen my frontend development fundamentals and gain hands-on experience with API integration, asynchronous JavaScript, geolocation, and dynamic DOM manipulation.

## 🌈 Features

- **Location Search:** Search for locations to get their weather information.
- **Current Weather:** Displays the current temperature and weather conditions.
- **Hourly Forecast:** Shows upcoming hourly weather forecasts.
- **Rain Probability:** Displays the probability of rain for upcoming hours.
- **Weather Details:** Provides humidity, wind speed, and UV index.
- **Current Location:** Fetches weather information using the user's device location.
- **Dynamic Backgrounds:** Background videos change according to weather conditions.
- **Responsive UI:** Layout designed for different screen sizes.

## 🛠️ Technologies & Tools

| Technology | Usage |
|---|---|
| HTML5 | Structuring the webpage |
| CSS3 | Styling, layouts, and glassmorphism effects |
| JavaScript | Application logic and dynamic content |
| Open-Meteo API | Weather data and geocoding |
| Nominatim API | Reverse geocoding and location details |
| Font Awesome | Icons |
| Git & GitHub | Version control |

## 🔌 APIs Used

**1. Open-Meteo API**

Used to retrieve:
- Current weather information
- Hourly temperature forecasts
- Rain probability
- Humidity
- Wind speed
- UV index
- Weather codes

Documentation: https://open-meteo.com/

**2. Nominatim API**

Used for reverse geocoding to retrieve location details using latitude and longitude.

Documentation: https://nominatim.org/

## 📂 Project Structure

```text
SkyBloom/
│
├── index.html
├── style.css
├── script.js
│
├── videos/
│   ├── sunny.mp4
│   ├── rainy.mp4
│   └── ...
│
└── README.md
```

*Note: This is an illustrative structure. Adjust the filenames and folders according to your actual repository.*

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/lovisha-jaat/SkyBloom.git
```

**2. Navigate to the project folder**

```bash
cd SkyBloom
```

**3. Run the website**

Open `index.html` in your browser, or use the Live Server extension in Visual Studio Code.

## 📚 Concepts Practiced

Through this project, I practised:

- Fetch API for retrieving external data.
- `async/await` for handling asynchronous operations.
- Working with API endpoints and JSON responses.
- Geolocation API for accessing device coordinates with permission.
- Converting location names into latitude and longitude.
- DOM manipulation for dynamically updating weather information.
- Conditional statements for displaying weather-based icons and backgrounds.
- CSS Flexbox, media queries, and responsive layouts.

## 🔮 Possible Future Improvements

- Add a 7-day weather forecast.
- Improve location search for more localities.
- Add a Celsius/Fahrenheit toggle.
- Improve the mobile layout.
- Display more detailed weather information.

## 👩‍💻 Author

**Lovisha Jaat**

- GitHub: [@lovisha-jaat](https://github.com/lovisha-jaat)

---

⭐ If you find this project interesting, feel free to explore the repository!

*Built for learning, practice, and improving frontend development skills.*
