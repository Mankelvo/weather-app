 async function getWeather(city){
    const apiKEY="c7ac579b803ca395e2a55069af06fdc9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKEY}`;

    const response = await fetch(url);
    const data = await response.json();
 return data;
};
   


async function showWeather(city){
    const data= await getWeather(city);
    document.getElementById("weather-icon").textContent=data.name;
    document.getElementById("weather-icon").textContent=data.weather[0].description;
    document.getElementById("main-temperature").textContent=`${data.main.temp}`
    getWeather(city);

};

const select = document.querySelector("select");
document.getElementById("get-weather-btn").addEventListener("change", (e)=>{
   select= e.target.value;
    showWeather(city);
})
