const apiKey  = "bae50f0cd5134b1cb8f221902252111";
const baseURL = "http://api.weatherapi.com/v1/"
const elmSubmit        = document.getElementById("submit");
const elmCity          = document.getElementById("city");
const elmTemp          = document.getElementById("temp-output");
const elmFeelsLike     = document.getElementById("feelslike-output");
const elmCloudCoverage = document.getElementById("cloud-coverage-output");
const elmWind          = document.getElementById("wind-output");
const elmLocation      = document.getElementById("location-output");
const elmCondition     = document.getElementById("condition-output");
const elmIcon          = document.getElementById("icon-output");

elmSubmit.addEventListener("click", fetchCityData);

function fetchCityData() {

  const city = elmCity.value;
  const req = `${baseURL}current.json?key=${apiKey}&q=${city}`;

  // Return if no input
  if (city.trim().length === 0)
    return;

  fetch(req)
    .then(res => res.json())
    .then(data => {
      console.log(data);
      /* Update data */
      const current = data.current;
      const iconSrc = `https:${current.condition.icon}`;
      const dayState = current.is_day === 1 ? "day" : "night";

      //elmIcon.src = "";
      elmIcon.src = `${iconSrc}`;
      elmTemp.innerText      = `${current.temp_c}°C/${current.temp_f}°F`;
      elmFeelsLike.innerText = `feels like: ${current.feelslike_c}°C/${current.feelslike_f}°F`;
      elmCloudCoverage.innerText = `cloud coverage: ${current.cloud}%`;
      elmCondition.innerText = `${current.condition.text.toLowerCase()}/${dayState}`;
      elmWind.innerText      = `wind: ${current.wind_dir} ${current.wind_kph}kph/${current.wind_mph}mph`;
      elmLocation.innerText  = `location: ${data.location.name}, ${data.location.country}`;
    })
    .catch(error => {
      console.log("error", error);
      alert(`No information found for city ${city}`);
      return;
    });

    /* 
    condition.icon
    conditon.text

    feelslike_c
    feelslike_f

    gust_kph
    gust_mph

    temp_c
    temp_f
    
    vis_km
    vis_miles

    */
}