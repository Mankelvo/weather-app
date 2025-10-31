 async function getWeather(city){
    const apiKEY="c7ac579b803ca395e2a55069af06fdc9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKEY}`;

    const response = await fetch(url);
    const data = await response.json();
 return data;
};
   
getWeather(city);

async function showWeather(city){
    const data= await getWeather(city);
    console.log(data);
    document.getElementById("weather-icon").textContent=data.name;
    document.getElementById("weather-icon").textContent=data.weather[0].description;
    document.getElementById("main-temperature").textContent=`${data.main.temp }`;
    document.getElementById("wind").textContent=`${data.main.wind }`


};

document.getElementById("get-weather-btn").addEventListener("click",()=>{
const city= document.querySelector("select").value;
    showWeather(city);
})
