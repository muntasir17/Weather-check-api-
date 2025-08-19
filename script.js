let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
let res = document.querySelector(".res");
let inp = document.querySelector(".inp");
let btn = document.querySelector(".btn")
let tempCOntainer = document.querySelector(".tempCOntainer");
let humidyText = document.querySelector(".humidyText");
let speedText = document.querySelector(".speedText");
let placeText = document.querySelector(".placeText");
let tempText = document.querySelector(".tempText");
btn.addEventListener("click",()=>{
let input = inp.value;
if(input === ""){
res.innerHTML = `Enter City Name`;
setTimeout(() => {
res.innerHTML = "";
}, 1000);
}else{
tempCOntainer.classList.remove("hidden");
let key = '2f34a4fcea8d34aedf458a3b4cd6efe6';
let url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${key}&units=metric`;
fetch(url)
.then(response => response.json())
.then(data => { 
tempText.innerHTML = `${data.main.temp} ° C`;
placeText.innerHTML = data.name;
humidyText.innerHTML = `${data.main.humidity} %`;
speedText.innerHTML = `${data.wind.speed} km / h`;
inp.value = "";
});
}
});


