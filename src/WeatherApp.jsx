import { useState } from 'react';
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
export default function WeatherApp(){
    let [WeatherInfo,setWeatherInfo] = useState({
        city:"Delhi",
        temp: 22,
        humidity: 56,
        pressure:931,
        wind: "31kph",
        last_updated: "12/7/2025",
    });

    function updateInfo(newInfo){
       setWeatherInfo(newInfo);
    }

   return(
    <div>
        <h2>Weather App By WanderLust</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info ={WeatherInfo}/>
    </div>
   )
}