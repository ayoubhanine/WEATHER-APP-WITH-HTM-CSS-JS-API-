

const aujourdHui = new Date();
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; 
const dateFormatee = aujourdHui.toLocaleDateString("fr-FR", options);
document.getElementById("date").textContent = dateFormatee;

const apiKey = "ed7eae0e8637a61fdf9786902916c655"; 

    const searchBtn = document.getElementById("searchBtn");
    const cityInput = document.getElementById("cityInput");
    const weatherDiv = document.getElementById("weather");
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;

    

    cityInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter")
         fetchWeather();
    });

    /*function fetchWeather() {
      const city = cityInput.value.trim().toLowerCase();;
      if (city !==`${city}` ) {
    weatherDiv.innerHTML = `<p style="color:red;">Veuillez sélectionner une ville correcte</p>`;
    return;
    
  }

      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},&appid=${apiKey}&units=metric&lang=fr`)
        .then(res => {
          if (res.status === 404) {
            weatherDiv.innerHTML = `<p>City not found</p>`;
            return null;
          }
          return res.json();
        })
        .then(data => {
          if (!data) return;

          const { name, main, weather,sys } = data;
            
          weatherDiv.innerHTML = `
            <h2><img class="aa" src="icons8-géorepérage.gif" width="22px" heigt="22px"></img> ${name}</h2>
            <p><img class="aa" src="sun.png" width="22px" heigt="22px"></img> <strong>Température :</strong> ${main.temp}°C</p>
            <p><img class="aa" src="humidity.png" width="22px" heigt="22px"></img><strong>Humidité :</strong> ${main.humidity}%</p>
            <p><strong>temperature min:</strong> ${main.temp_min}°C</p>
              <p><strong>temperature max:</strong> ${main.temp_max}°C</p>
          <p><strong>Country:</strong> ${sys.country}</p>

            <p><strong>Conditions :</strong> ${weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="weather icon" /> `;
            document.querySelector(".immg").style.display = "none";
        })
        
        .catch(() => {
          weatherDiv.innerHTML = `<p>Erreur lors de la récupération des données.</p>`;
        });
    }*/
   function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      // Les 3 prochaines prévisions
      const HoursNumb = data.list.slice(0, 3);

      let html = `<h2><img class="aa" src="icons8-géorepérage.gif" width="22px" heigt="22px"></img> ${data.city.name}(${data.city.country})</h2>`;

      HoursNumb.forEach(f => {
        html += `
          <div>
            <h3>${f.dt_txt}</h3>
            <p><h1>  <img src="https://openweathermap.org/img/wn/${f.weather[0].icon}.png">${f.main.temp}°C</h1></p>
            <p><img class="aa" src="humidity.png" width="22px" heigt="22px"></img> Humidité : ${f.main.humidity}%</p>
            <p>${f.weather[0].description}</p>
            
            
          </div>
        `;
      });

      weatherDiv.innerHTML = html;
      document.querySelector(".immg").style.display = "none";
    });
}

    function ChangerTheme() {
      const body = document.querySelector(".container");
    if (body.classList.contains('day-theme')) {
      body.classList.replace('day-theme', 'night-theme');
      themeToggle.textContent = "changer le theme (Mode Jour)";
    } else {
      body.classList.replace('night-theme', 'day-theme');
      themeToggle.textContent = "changer le theme (Mode Nuit)";
    }
  
}

