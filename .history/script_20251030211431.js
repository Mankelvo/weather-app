 async function getWeather(city){
    const apiKEY="c7ac579b803ca395e2a55069af06fdc9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKEY}`;

    const response = await fetch(url);
    const data = await response.json();
    return data;
};
   

async function showWeather(city){
    const data= await getWeather(city);
    document.getElementById("state").textContent=`${data.name}, ${data.sys.country }`;

 document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
 document.getElementById("weather-name").textContent=`${data.weather[0].main}`

    document.getElementById("main-temperature").textContent=`${data.main.temp }°C`;
     document.getElementById("feels-like").textContent=`Feels like: ${data.main["feels_like"]}°C`;
         document.getElementById("humidity").textContent=`Humidity: ${data.main.humidity }%`;
    document.getElementById("wind").textContent=`Wind: ${data.wind.speed }m/s`;
    document.getElementById("weather-main").textContent=`${data.weather[0].main}`;
    document.getElementById("location").textContent=`${data.name}, ${data.sys.country }`;






};

document.getElementById("get-weather-btn").addEventListener("click",()=>{
const city= document.querySelector("select").value;
    showWeather(city);
});
