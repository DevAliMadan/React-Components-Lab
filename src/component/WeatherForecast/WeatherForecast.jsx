import "./WeatherForecast.css";

const WeatherForecasts = (props) => {
  return (
    <>
      <div className="weather">
        <h2>{props.weather.day}</h2>
        <img src={props.weather.img} alt="" />
        <p>
          <span>conditions:</span> {props.weather.conditions}
        </p>
        <p>
          <span>time: </span> {props.weather.time}
        </p>
      </div>
    </>
  );
};

export default WeatherForecasts;
