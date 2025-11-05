import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infoBox.css'
import ThunderstormTwoToneIcon from '@mui/icons-material/ThunderstormTwoTone';
import WbSunnyTwoToneIcon from '@mui/icons-material/WbSunnyTwoTone';
import SevereColdTwoToneIcon from '@mui/icons-material/SevereColdTwoTone';
export default function InfoBox({info}){
  let Rain_URL = "https://images.unsplash.com/photo-1552486289-7a93ac6d69a5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJhaW55JTIwZGF5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1000";
  let Cold_URL = "https://plus.unsplash.com/premium_photo-1680720455757-0440b371f45f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29sZCUyMGRheXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000";
  let Hot_URL = "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwZGF5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1000";

    
    return(
        <div>
            <div className='card-Container'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?Rain_URL
            :info.temp>27?Hot_URL
            :Cold_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humidity>80?<ThunderstormTwoToneIcon/>
            :info.temp>27?<WbSunnyTwoToneIcon/>
            :<SevereColdTwoToneIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} >
          <div>Temperature = {info.temp}&deg;c</div><br />
          <div>Humidity = {info.humidity}</div><br />
          <div> Air Pressure = {info.pressure}mb</div><br />
          <div>Wind = {info.wind}kph</div><br />
          <div>Updated_date = {info.last_updated}</div><br />
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    )
}