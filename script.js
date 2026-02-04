"use strict";

// QUERY SELECTORS (HEADER)
const locationEl = document.querySelector(".location");

// QUERY SELECTORS (TODAY SECTION)
const todayWeatherIconEl = document.querySelector(".weather-icon-today");
const todayTemperatureEl = document.querySelector(".temperature-today");
const todayHumidityEl = document.querySelector(".value-today-humidity");
const todayWindSpeedEl = document.querySelector(".value-today-wind_speed");
const todayWindDirectionEl = document.querySelector(
  ".value-today-wind_direction"
);
const todayWindGustsEl = document.querySelector(".value-today-wind_gusts");
const todaySurfacePressureEl = document.querySelector(
  ".value-today-surface_pressure"
);
const todayCloudCoverEl = document.querySelector(".value-today-cloud_cover");
const todayPrecipitationEl = document.querySelector(
  ".value-today-precipitation"
);
const todayRainEl = document.querySelector(".value-today-rain");
const todayShowersEl = document.querySelector(".value-today-showers");
const todaySnowfallEl = document.querySelector(".value-today-snowfall");

const dateToday = document.querySelector(".date-today");
const today = new Date();
console.log(today);
console.log(today.toISOString());
dateToday.textContent = today.toLocaleDateString();

const getLocation = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const getIconMapping = function (code, isDay) {
  const weatherIconMap = {
    0:
      isDay === 1
        ? "img/Weather_Icons/Sunny_Icon.PNG"
        : "img/Weather_Icons/Night_Icon.PNG",
    1:
      isDay === 1
        ? "img/Weather_Icons/PartlyCloudy_icon.PNG"
        : "img/Weather_Icons/PartlyCloudNight_Icon.PNG",
    2:
      isDay === 1
        ? "img/Weather_Icons/PartlyCloudy_icon.PNG"
        : "img/Weather_Icons/PartlyCloudNight_Icon.PNG",
    3: "img/Weather_Icons/Cloudy_Icon.PNG",

    // FOG
    41: "img/Weather_Icons/Fog_Icon.PNG",
    42: "img/Weather_Icons/Fog_Icon.PNG",
    43: "img/Weather_Icons/Fog_Icon.PNG",
    44: "img/Weather_Icons/Fog_Icon.PNG",
    45: "img/Weather_Icons/Fog_Icon.PNG",
    46: "img/Weather_Icons/Fog_Icon.PNG",
    47: "img/Weather_Icons/Fog_Icon.PNG",
    48: "img/Weather_Icons/Fog_Icon.PNG",
    49: "img/Weather_Icons/Fog_Icon.PNG",

    // Group drizzle
    15: "img/Weather_Icons/Rain_Icon.PNG",
    51: "img/Weather_Icons/Rain_Icon.PNG",
    53: "img/Weather_Icons/Rain_Icon.PNG",
    55: "img/Weather_Icons/Rain_Icon.PNG",

    // Group rain
    60: "img/Weather_Icons/Rain_Icon.PNG",
    61: "img/Weather_Icons/Rain_Icon.PNG",
    62: "img/Weather_Icons/Rain_Icon.PNG",
    63: "img/Weather_Icons/Rain_Icon.PNG",
    64: "img/Weather_Icons/Rain_Icon.PNG",
    65: "img/Weather_Icons/Rain_Icon.PNG",
    66: "img/Weather_Icons/Rain_Icon.PNG",
    67: "img/Weather_Icons/Rain_Icon.PNG",
    68: "img/Weather_Icons/Rain_Icon.PNG",
    69: "img/Weather_Icons/Rain_Icon.PNG",

    // Group snow showers, etc.
    70: "img/Weather_Icons/Snowing_Icon.PNG",
    71: "img/Weather_Icons/Snowing_Icon.PNG",
    72: "img/Weather_Icons/Snowing_Icon.PNG",
    73: "img/Weather_Icons/Snowing_Icon.PNG",
    74: "img/Weather_Icons/Snowing_Icon.PNG",
    75: "img/Weather_Icons/Snowing_Icon.PNG",
    85: "img/Weather_Icons/Snowing_Icon.PNG",
    86: "img/Weather_Icons/Snowing_Icon.PNG",

    // Sleet
    83: "img/Weather_Icons/Sleet_Icon.PNG",
    84: "img/Weather_Icons/Sleet_Icon.PNG",

    // Hail
    87: "img/Weather_Icons/Hail_Icon.PNG",
    88: "img/Weather_Icons/Hail_Icon.PNG",
    89: "img/Weather_Icons/Hail_Icon.PNG",
    90: "img/Weather_Icons/Hail_Icon.PNG",

    // Thunderstorms
    17: "img/Weather_Icons/ThunderStorm_Icon.PNG",
    19: "img/Weather_Icons/ThunderStorm_Icon.PNG",
    95: "img/Weather_Icons/ThunderStorm_Icon.PNG",
    96: "img/Weather_Icons/ThunderStorm_Icon.PNG",
    99: "img/Weather_Icons/ThunderStorm_Icon.PNG",
  };
  return weatherIconMap[code];
};

const renderLocation = function (lat, lng) {
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
  )
    .then((response) => response.json())
    .then((data) => {
      // console.log(data.city);
      // console.log(data.principalSubdivision);
      document
        .querySelector(".location")
        .insertAdjacentHTML(
          "beforeend",
          `${data.city}, ${data.principalSubdivision}`
        );
    });
};

const renderToday = function (data) {
  /* TODAY SECTION */
  todayWeatherIconEl.src = getIconMapping(
    data.current.weather_code,
    data.current.is_day
  );
  if (data.current.wind_speed_10m >= 20 && data.current.wind_gusts_10m >= 25) {
    todayWeatherIconEl.src = "img/Weather_Icons/Windy_Icon.PNG";
  }

  todayTemperatureEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.temperature_2m}${data.current_units.temperature_2m}`
  );
  todayHumidityEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.relative_humidity_2m} ${data.current_units.relative_humidity_2m}`
  );
  todayWindSpeedEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`
  );
  todayWindDirectionEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.wind_direction_10m} ${data.current_units.wind_direction_10m}`
  );
  todayWindGustsEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.wind_gusts_10m} ${data.current_units.wind_gusts_10m}`
  );
  todaySurfacePressureEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.surface_pressure} ${data.current_units.surface_pressure}`
  );
  todayCloudCoverEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.cloud_cover} ${data.current_units.cloud_cover}`
  );
  todayPrecipitationEl.insertAdjacentHTML(
    "beforeend",
    data.current_units.precipitation > 1
      ? `${data.current.precipitation} ${data.current_units.precipitation}es`
      : `${data.current.precipitation} ${data.current_units.precipitation}`
  );
  todayRainEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.rain} ${data.current_units.rain}`
  );
  todayShowersEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.showers} ${data.current_units.showers}`
  );
  todaySnowfallEl.insertAdjacentHTML(
    "beforeend",
    `${data.current.snowfall} ${data.current_units.snowfall}`
  );
  /**************************/
};

// ATTEMPT TO REFACTOR FOR 'TODAY' SECTION (DRY = DontRepeatYourself)
// const insertHTMLDaily = function (element, API_Field) {
//   console.log(typeof element);
//   console.log(API_Field); //${data.daily_units.API_Field}`
//   const valueOne = "data.daily." + element + [i];
//   for (let i = 0; i < 7; i++) {
//     document
//       .querySelector(element + i)
//       .insertAdjacentHTML("beforeend", `${valueOne}`);
//   }
// };

const parseDate = function (date) {
  let newDateArray = date.split("-");
  return `${newDateArray[1]}/${newDateArray[2]}`;
};

const getTime = (stringData) => stringData.slice(stringData.indexOf("T") + 1);
// {
//   const dividerIndex = stringData.indexOf("T");
//   console.log(stringData.slice(dividerIndex + 1));
// };

const getDate = (stringData) => stringData.slice(0, stringData.indexOf("T"));

/********************** TO-DO **********************/
// FIND A WAY TO REFACTOR getWeatherIcon
/***************************************************/

// const getWeatherIcon = function (data, i) {
//   let weatherIcon = getIconMapping(data.weather_code[i], 1);
//   //Below 'if statement' is not in getIconMapping function because there is no weather code for wind. Googled what is considered a windy day and got below values for wind speed and wind gust
//   if (
//     (data.wind_speed_10m_max[i] >= 20 && data.wind_gusts_10m_max[i] >= 25) ||
//     data.wind_speed_10m[i] >= 20
//   ) {
//     weatherIcon = "img/Weather_Icons/Windy_Icon.PNG";
//   }
//   return weatherIcon;
// };

const getWeatherIconDaily = function (data, i) {
  let weatherIcon = getIconMapping(data.daily.weather_code[i], 1);
  //Below 'if statement' is not in getIconMapping function because there is no weather code for wind. Googled what is considered a windy day and got below values for wind speed and wind gust
  if (
    data.daily.wind_speed_10m_max[i] >= 20 &&
    data.daily.wind_gusts_10m_max[i] >= 25
  ) {
    weatherIcon = "img/Weather_Icons/Windy_Icon.PNG";
  }
  return weatherIcon;
};

const getWeatherIconHourly = function (data, i) {
  let weatherIcon = getIconMapping(data.hourly.weather_code[i], 1);
  //Below 'if statement' is not in getIconMapping function because there is no weather code for wind. Googled what is considered a windy day and got below values for wind speed and wind gust
  if (data.hourly.wind_speed_10m[i] >= 20) {
    weatherIcon = "img/Weather_Icons/Windy_Icon.PNG";
  }
  return weatherIcon;
};

const renderDaily = function (data) {
  // insertHTMLDaily("value-daily-min_temp_", "temperature_2m_min");

  // console.log(data.daily.weather_code);
  for (let i = 0; i < 7; i++) {
    const dateReformatted = parseDate(data.daily.time[i]);

    const html = `<div class="container-day-info container-day_${i}">
      <time class="date date-daily_0">${dateReformatted}</time>
      <img
        class="weather-icon-daily weather-icon-daily_${i}"
        src=${getWeatherIconDaily(data, i)}
        alt="icon"
      />
      <p class="field field-daily">Min Temp:</p>
      <data class="value value-daily value-daily-min_temp_0">${
        data.daily.temperature_2m_min[i]
      } ${data.daily_units.temperature_2m_min}</data>
      <p class="field field-daily">Max Temp:</p>
      <data class="value value-daily value-daily-max_temp_0">${
        data.daily.temperature_2m_max[i]
      } ${data.daily_units.temperature_2m_max}</data>
    </div>`;

    document.querySelector(".list-days").insertAdjacentHTML("beforeend", html);
  }
};

const renderHourly = function (data) {
  const startingIndex = data.hourly.time.findIndex(
    (element) =>
      element ===
      data.current.time
        .slice(0, data.current.time.indexOf("T") + 3)
        .concat(":00")
  );
  for (let i = startingIndex; i < 72 + startingIndex; i++) {
    if (getTime(data.hourly.time[i]) === "00:00") {
      const timeHtml = `<div class="container-hourly-item container-hourly-date">
          <p>${getDate(data.hourly.time[i])}</p>
        </div>`;
      document
        .querySelector(".container-hourly-list")
        .insertAdjacentHTML("beforeend", timeHtml);
    }

    const html = `<div class="container-hourly-item">
    <time class="time-hourly">${getTime(data.hourly.time[i])}</time>
    <p class="value value-hourly value-hourly-temp">${
      data.hourly.temperature_2m[i]
    }${data.hourly_units.temperature_2m}</p>
    <div class="container-img-hourly">
      <img
        class="weather-icon-hourly"
        src=${getWeatherIconHourly(data, i)}
        alt="icon"
      />
    </div>
    <p class="value value-hourly value-hourly-windspeed">${
      data.hourly.wind_speed_10m[i]
    } ${data.hourly_units.wind_speed_10m}</p>
    <p class="value value-hourly value-hourly-winddirection">${
      data.hourly.wind_direction_10m[i]
    } ${data.hourly_units.wind_direction_10m}</p>
    <p class="value value-hourly value-hourly-humidity">${
      data.hourly.relative_humidity_2m[i]
    } ${data.hourly_units.relative_humidity_2m}</p>
  <p class="value value-hourly value-hourly-precipitation">${
    data.hourly.precipitation_probability[i]
  } ${data.hourly_units.precipitation_probability}</p>
  </div>`;

    //

    document
      .querySelector(".container-hourly-list")
      .insertAdjacentHTML("beforeend", html);
  }
};

const renderData = function (data) {
  /* HEADER */
  // locationEl = data.l
  /**************************/

  renderToday(data);
  renderDaily(data);
  renderHourly(data);
};

const getWeatherData = function (latitude, longitude) {
  getLocation().then((pos) => {
    const { latitude, longitude } = pos.coords;
    // console.log(pos);

    renderLocation(latitude, longitude);

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,uv_index_clear_sky_max,rain_sum,showers_sum,snowfall_sum,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,precipitation_hours,precipitation_probability_max&hourly=temperature_2m,weather_code,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,snow_depth,wind_speed_10m,wind_speed_80m,wind_direction_10m,wind_direction_80m,surface_pressure,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,uv_index,is_day,thunderstorm_probability,rain_probability,snowfall_probability,uv_index_clear_sky,sunshine_duration,pressure_msl&models=gfs_seamless&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,weather_code,snowfall,cloud_cover,surface_pressure,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=auto&wind_speed_unit=mph&precipitation_unit=inch&temperature_unit=fahrenheit`
    )
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        renderData(data);
        console.log(data);
      })
      .catch((err) => {
        console.log(`ERROR: ${err}`);
      });
  });

  //BELOW IS DIFFERENT WEATHER API
  /*
  fetch(`https://api.weather.gov/points/${latitude},${longitude}`)
    .then(function (response) {
      console.log(response);
      return response.json();
    })
    .then(function (data) {
      console.log(data);
      console.log();
      console.log(data.properties.observationStations);
    });
    */
};

getWeatherData();
