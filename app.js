    const apikey="63bfe19c6a644ed99f2763a19349370f";
       const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
       const searchbox=document.querySelector(".search input");
       const searchbtn=document.querySelector(".search button");
       const imgweather=document.querySelector(".weather-icon");
       async function checkweather(city){
     const response=await fetch(apiurl + city+`&appid=${apikey}`);
     if(response.status==404){
        document.querySelector(".error").style.display="block"
           document.querySelector(".Weather").style.display="none"
     }
     var data =await response.json();
   
      document.querySelector(".city").innerHTML=data.name;
      document.querySelector(".temp").innerHTML=Math.round(data.main.temp )+"°C";
      document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
      document.querySelector(".wind").innerHTML=data.wind.speed+"km";
      if(data.weather[0].main=="Clouds"){
        imgweather.src="./images/clouds.png"
      }
      else if(data.weather[0].main=="Clear"){
         imgweather.src="./images/clear.png"

      }
        else if(data.weather[0].main=="Rain"){
         imgweather.src="./images/rain.png"

      }
        else if(data.weather[0].main=="Dizzle"){
         imgweather.src="./images/drizzle.png"

      }
        else if(data.weather[0].main=="Mist"){
         imgweather.src="./images/mist.png"

      }
      document.querySelector(".Weather").style.display="block";
      document.querySelector(".error").style.display="none"

       }


      searchbtn.addEventListener("click",()=>{
        checkweather(searchbox.value)
      })

     