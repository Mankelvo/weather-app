 async function getWeather(city){
    const apiKEY="c7ac579b803ca395e2a55069af06fdc9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKEY}`;

    const response = await fetch(url);
    const data = await response.json();
 console.log(data);
};
   
getWeather("Paris");
/*
async function showWeather(city){
    const data= await getWeather(city);
    document.getElementById("weather-icon").textContent=data.name;
    document.getElementById("weather-icon").textContent=data.weather[0].description;
    document.getElementById("main-temperature").textContent=`${data.main.temp }`;
     document.getElementById("feels-like").textContent=`${data.main.feels-like }`;
         document.getElementById("humidity").textContent=`${data.main.humidity }`;
    document.getElementById("wind").textContent=`${data.wind.speed }`;
        document.getElementById("wind-gust").textContent=`${data.wind.deg }`;
    document.getElementById("weather-main").textContent=`${data.weather[0].main}`;
        document.getElementById("main-temperature").textContent=`${data.main.temp }`;






};

document.getElementById("get-weather-btn").addEventListener("click",()=>{
const city= document.querySelector("select").value;
    showWeather(city);
})*/
