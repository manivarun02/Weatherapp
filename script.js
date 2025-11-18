let apikey = "e318b80204037176c9b696acf46d2f00";
let apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let searchbox = document.querySelector("#input");
let searchbtn = document.querySelector("#btn");

async function checkweather(city){
    const res = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await res.json();
    if (data.cod !== 200) {
        document.querySelector("#city").innerHTML = "Not found";
        document.querySelector("#reading").innerHTML = "--";
        document.querySelector("#humid").innerHTML = "--";
        return;
    }
    document.querySelector("#city").innerHTML = data.name;
    document.querySelector("#reading").innerHTML = data.main.temp + "°C";
    document.querySelector("#humid").innerHTML = data.main.humidity + "%humidity";
}

searchbtn.addEventListener("click", () => {
    if(searchbox.value.trim() !== "") checkweather(searchbox.value);
});
