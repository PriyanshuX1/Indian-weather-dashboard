// 50 major Indian cities with lat/lon
const cities = {
  "Kolkata": { lat: 22.5726, lon: 88.3639 },
  "Mumbai": { lat: 19.0760, lon: 72.8777 },
  "Delhi": { lat: 28.6139, lon: 77.2090 },
  "Bengaluru": { lat: 12.9716, lon: 77.5946 },
  "Hyderabad": { lat: 17.3850, lon: 78.4867 },
  "Ahmedabad": { lat: 23.0225, lon: 72.5714 },
  "Chennai": { lat: 13.0827, lon: 80.2707 },
  "Pune": { lat: 18.5204, lon: 73.8567 },
  "Jaipur": { lat: 26.9124, lon: 75.7873 },
  "Lucknow": { lat: 26.8467, lon: 80.9462 },
  "Surat": { lat: 21.1702, lon: 72.8311 },
  "Kanpur": { lat: 26.4499, lon: 80.3319 },
  "Nagpur": { lat: 21.1458, lon: 79.0882 },
  "Indore": { lat: 22.7196, lon: 75.8577 },
  "Thane": { lat: 19.2183, lon: 72.9781 },
  "Bhopal": { lat: 23.2599, lon: 77.4126 },
  "Visakhapatnam": { lat: 17.6868, lon: 83.2185 },
  "Pimpri-Chinchwad": { lat: 18.6278, lon: 73.8133 },
  "Patna": { lat: 25.5941, lon: 85.1376 },
  "Vadodara": { lat: 22.3072, lon: 73.1812 },
  "Ghaziabad": { lat: 28.6692, lon: 77.4538 },
  "Ludhiana": { lat: 30.9010, lon: 75.8573 },
  "Agra": { lat: 27.1767, lon: 78.0081 },
  "Nashik": { lat: 19.9975, lon: 73.7898 },
  "Faridabad": { lat: 28.4089, lon: 77.3178 },
  "Meerut": { lat: 28.9845, lon: 77.7064 },
  "Rajkot": { lat: 22.3039, lon: 70.8022 },
  "Kalyan-Dombivali": { lat: 19.2403, lon: 73.1309 },
  "Vasai-Virar": { lat: 19.3910, lon: 72.8397 },
  "Varanasi": { lat: 25.3176, lon: 82.9739 },
  "Srinagar": { lat: 34.0837, lon: 74.7973 },
  "Aurangabad": { lat: 19.8762, lon: 75.3433 },
  "Dhanbad": { lat: 23.7957, lon: 86.4304 },
  "Amritsar": { lat: 31.6340, lon: 74.8723 },
  "Navi Mumbai": { lat: 19.0330, lon: 73.0297 },
  "Allahabad": { lat: 25.4358, lon: 81.8463 },
  "Ranchi": { lat: 23.3441, lon: 85.3096 },
  "Howrah": { lat: 22.5958, lon: 88.2636 },
  "Coimbatore": { lat: 11.0168, lon: 76.9558 },
  "Jabalpur": { lat: 23.1815, lon: 79.9864 },
  "Gwalior": { lat: 26.2183, lon: 78.1828 },
  "Vijayawada": { lat: 16.5062, lon: 80.6480 },
  "Jodhpur": { lat: 26.2389, lon: 73.0243 },
  "Madurai": { lat: 9.9252, lon: 78.1198 },
  "Raipur": { lat: 21.2514, lon: 81.6296 },
  "Kota": { lat: 25.2138, lon: 75.8648 },
  "Guwahati": { lat: 26.1445, lon: 91.7362 },
  "Chandigarh": { lat: 30.7333, lon: 76.7794 },
  "Solapur": { lat: 17.6599, lon: 75.9064 },
  "Hubli-Dharwad": { lat: 15.3647, lon: 75.1237 },
  "Mysore": { lat: 12.2958, lon: 76.6394 },
  "Tiruchirappalli": { lat: 10.7905, lon: 78.7047 }
};

// Function to calculate local time (IST)
function getLocalTime() {
  const nowUTC = new Date().getTime() + new Date().getTimezoneOffset() * 60000;
  const IST_OFFSET = 5.5; // UTC+5:30
  const localTime = new Date(nowUTC + IST_OFFSET * 3600000);
  const hours = localTime.getHours();
  const minutes = localTime.getMinutes();
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

// Function to create 26 stars at night
function createStars() {
  document.querySelectorAll('.night-star').forEach(el => el.remove());
  for (let i = 0; i < 26; i++) {
    const star = document.createElement('div');
    star.classList.add('night-star');
    star.style.position = 'absolute';
    star.style.width = Math.random() * 2 + 1 + 'px';
    star.style.height = star.style.width;
    star.style.borderRadius = '50%';
    star.style.backgroundColor = 'white';
    star.style.top = Math.random() * 90 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.opacity = Math.random() * 0.8 + 0.2;
    star.style.pointerEvents = 'none';
    document.body.appendChild(star);
  }
}

// Main weather function
async function getWeather() {
  const cityInput = document.getElementById("cityInput").value.trim();
  const weatherCard = document.getElementById("weatherResult");
  weatherCard.classList.remove("show");

  if (!cityInput) {
    alert("Please enter a city");
    return;
  }

  const cityKey = Object.keys(cities).find(
    key => key.toLowerCase() === cityInput.toLowerCase()
  );

  if (!cityKey) {
    weatherCard.innerHTML = `<p>City not found</p>`;
    return;
  }

  const { lat, lon } = cities[cityKey];
  const localTime = getLocalTime();
  const hours = parseInt(localTime.split(':')[0]);

  // Reset classes and stars/moon
  document.body.className = '';
  document.querySelectorAll('.night-star, .moon').forEach(el => el.remove());

  // Time-based background
  if (hours >= 6 && hours < 12) document.body.classList.add('morning');
  else if (hours >= 12 && hours < 16) document.body.classList.add('afternoon');
  else if (hours >= 16 && hours < 19) document.body.classList.add('evening');
  else document.body.classList.add('night');

  // Night stars + crescent moon
  if (document.body.classList.contains('night')) {
    createStars();
    const moon = document.createElement('div');
    moon.classList.add('moon');
    document.body.appendChild(moon);
  }

  // Hardcoded weather simulation
  const temp = Math.floor(Math.random() * 10 + 25); // Random 25–35°C
  const wind = Math.floor(Math.random() * 10 + 1); // Random 1–10 m/s
  const direction = Math.floor(Math.random() * 360); // Random wind direction

  // Update card
  weatherCard.innerHTML = `
    <h2>${cityKey}, India</h2>
    <p>🌡️ Temperature: ${temp}°C</p>
    <p>🌬️ Wind Speed: ${wind} m/s</p>
    <p>🧭 Wind Direction: ${direction}°</p>
    <p>🕒 Local Time: ${localTime}</p>
  `;
  weatherCard.classList.add("show");
}

// Quick city buttons
function getWeatherFromButton(city) {
  document.getElementById("cityInput").value = city;
  getWeather();
}