import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
export default function SearchBox({updateInfo}){
    let[city,setcity] = useState("");
    let[error,seterror] = useState(false);
    const API_URL = "https://api.weatherapi.com/v1/current.json";
    const API_KEY = "942e7ebbbe0b4a7db31190748252110";

     async function getWeatherInfo(){
       try{
        let response= await fetch(`${API_URL}?key=${API_KEY}&q=${city}`);
       let jsonResponce = await response.json();
       console.log(jsonResponce);
        let result = {
        city: city,
        temp: jsonResponce.current.temp_c,
        humidity: jsonResponce.current.humidity,
        pressure: jsonResponce.current.pressure_mb,
        wind: jsonResponce.current.wind_kph,
        last_updated: jsonResponce.current.last_updated,
      }
      console.log(result);
      return result;
    }catch(err){
        throw(err);
    }
      
    };

    function handleChange(event){
        setcity(event.target.value);
    };

    async function handleSubmit(event){
        try{
           event.preventDefault();
           console.log(city);
           setcity("");
           let newInfo = await getWeatherInfo();
           updateInfo(newInfo);
        }catch(err){
            seterror(true);
        }
       

    }
    return(
        <div > 
            <form onSubmit={handleSubmit}>
                <TextField id="City"
                 label="City Name"
                  variant="outlined" 
                  required
                  value={city}
                  onChange={handleChange}/>
                <br /><br />
                <Button  className="SearchBox" variant="contained" size="large" type='submit' >Search </Button>
                {error && <p style={{color:"red"}}>No such Place exist</p>}
      

            </form>
        </div>
    )
}