let city=document.getElementById("city");
let temp=document.getElementById("temp");
let type=document.getElementById("type");
let image=document.getElementById("img"); // we select all the elements 
let input=document.getElementById("inp");

const API_key="6d83156e4e40ca97d0c6924b832fe00c";
// we need a api key to call the api

// like hum we get the data from api we made request to api either it will pending mode , complete or reject so await wait until we get the request.
// await wait krta h jab tak response na mil jaye warna js next code ko execute kar dega 

const data=async function(search){
    let getData= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_key}&units=metric`);
    console.log(getData);
    let jsonData=await getData.json();
    console.log(jsonData);
    console.log(jsonData.name);

    if(jsonData.cod == 400){ // 400 when you write the nonthing 
        alert("Please Enter Location")
        image.src="error1.png";
        city.innerHTML="";
        temp.innerHTML="";
        type.innerHTML="";
    }
    if(jsonData.cod == 404){ // 404 when you write the wrong location
        alert("Please Enter Write Location")
        image.src="error2.png";
        city.innerHTML=search;
        temp.innerHTML="";
        type.innerHTML="";
    }
    
    city.innerHTML=search;
    temp.innerHTML=Math.floor(jsonData.main.temp)+"°C";
    type.innerHTML=jsonData.weather[0].main;

    if(type.innerHTML == "Clouds"){ // we set the diffrent images when diffrent type shows
        image.src="Clouds.png"
    }else if(type.innerHTML == "Clear"){
        image.src="clears.png"
    }else if(type.innerHTML == "Rain"){
        image.src="rain.png"
    }else if(type.innerHTML == "Snow"){
        image.src="rain.png"
    }else if(type.innerHTML == "Haze"){
        image.src="haze.png"
    }else if(type.innerHTML == "Strom"){
        image.src="strom.png"
    }
    input.value="";



}
function myFun(){
    search=input.value;
    data(search);
}