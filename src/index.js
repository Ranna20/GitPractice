// Weather data
let weather = {
  paris: {
    temp: 19.7,
    humidity: 80,
  },
  tokyo: {
    temp: 17.3,
    humidity: 50,
  },
  lisbon: {
    temp: 30.2,
    humidity: 20,
  },
  "san francisco": {
    temp: 20.9,
    humidity: 100,
  },
  moscow: {
    temp: -5,
    humidity: 20,
  },
};

// Display current date and time
function displayCurrentDate() {
  const now = new Date();
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const day = days[now.getDay()];
  let hours = now.getHours();
  let minutes = now.getMinutes().toString().padStart(2, "0");
  const timeString = `${hours}:${minutes}`;

  return `${day} ${timeString}`;
}

// Function to handle city search
function searchCity(event) {
  event.preventDefault(); // Prevent form from reloading the page

  // Get the city from the search input
  const searchInput = document.querySelector('input[type="search"]');
  let city = searchInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  city = city.toLowerCase().trim();

  if (weather[city] !== undefined) {
    // Display the city name properly formatted
    const displayCity = city
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    document.getElementById("city-name").textContent = displayCity;

    // Get temperature
    const temperature = weather[city].temp;
    const celsiusTemperature = Math.round(temperature);
    const fahrenheitTemperature = Math.round((temperature * 9) / 5 + 32);
    document.getElementById(
      "temperature-display"
    ).innerHTML = `☀️ ${celsiusTemperature}°C / ${fahrenheitTemperature}°F`;

    // Get humidity
    const humidity = weather[city].humidity;
    document.getElementById("humidity").textContent = `🌡️ ${humidity}%`;
  } else {
    alert(
      `Sorry we don't know the weather for this city, try going to https://www.google.com/search?q=weather+${city}`
    );
  }
  searchInput.value = "";
}

function initializePage() {
  const dateTime = displayCurrentDate();
  const dateElement = document.getElementById("current-date");
  if (dateElement) {
    dateElement.innerHTML = dateTime;
  }
  const form = document.getElementById("search-form");
  if (form) {
    form.addEventListener("submit", searchCity);
  }
}

// Initialize the page when it loads
initializePage();
