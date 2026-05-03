import React, { useState } from "react";
import "./WeatherPage.css";

const week = [
  { day: "SUN", icon: "🌤️", temp: "34°" },
  { day: "MON", icon: "⛅", temp: "33°" },
  { day: "TUE", icon: "🌦️", temp: "35°" },
  { day: "WED", icon: "☀️", temp: "34°" },
  { day: "THU", icon: "⛅", temp: "32°" },
  { day: "FRI", icon: "☀️", temp: "33°" },
  { day: "SAT", icon: "🌤️", temp: "33°" }
];

const hourly = [
  { time: "09:00", icon: "🌤️", temp: 29 },
  { time: "12:00", icon: "☀️", temp: 32 },
  { time: "15:00", icon: "🌤️", temp: 30 },
  { time: "18:00", icon: "⛅", temp: 28 },
  { time: "21:00", icon: "🌙", temp: 27 }
];

const extended = [
  { day: "Today", icon: "🌤️", hi: "86°", low: "67°" },
  { day: "Sunday", icon: "🌤️", hi: "83°", low: "74°" },
  { day: "Monday", icon: "☀️", hi: "79°", low: "69°" },
  { day: "Tuesday", icon: "☀️", hi: "79°", low: "69°" },
  { day: "Wednesday", icon: "☀️", hi: "78°", low: "67°" }
];

const chartData = [28, 32, 34, 30, 35, 33, 28, 30, 31, 32, 30, 34, 36, 33, 29];
const precBars = [30, 40, 60, 50, 80, 55, 40];

const alerts = [
  {
    icon: "🌦️",
    title: "Thunderstorms",
    temp: "33° / 28°",
    wind: "ssw 11 km/h",
    rain: "30%"
  },
  {
    icon: "🌦️",
    title: "Heavy Rain",
    temp: "29° / 25°",
    wind: "ssw 9 km/h",
    rain: "45%"
  }
];

export default function WeatherPage({ onGoHome=()=>{}, onBack=()=>{} }) {
  const [tab, setTab] = useState(0);
  return (
    <div className="weather-page-bg">
      <div className="weather-center-card">
        <header className="weather-header">
          <button className="back-btn" onClick={onBack}>←</button>
          <span className="weather-title">Sonepur, Odisha</span>
          <button className="home-btn" onClick={onGoHome}>🏠</button>
        </header>
        <nav className="weather-tabs-row">
          {["Today", "Forecast", "Precipitation", "Radar"].map((t, i) => (
            <div
              className={`weather-tab${tab === i ? " active" : ""}`}
              key={t}
              onClick={() => setTab(i)}
            >
              {t}
            </div>
          ))}
        </nav>
        <div className="weather-scroll-body">
        {/* TODAY */}
        {tab === 0 && (
          <div>
            <div className="weather-panel">
              <div className="weather-row-sb">
                <div>
                  <span className="weather-icon-lg">🌤️</span>
                </div>
                <div>
                  <div className="weather-main-temp">33°</div>
                  <div className="weather-main-sub">Partly Cloudy</div>
                </div>
              </div>
              <div className="weather-date-row">Saturday, 11 Sept</div>
              <div className="weather-metrics">
                <div>Precip: 21%</div>
                <div>Humidity: 59%</div>
                <div>Wind: 10 km/h</div>
                <div>Sunset: 29%</div>
              </div>
            </div>
            {/* HOURLY */}
            <div className="weather-card-bar weather-hourly-row">
              {hourly.map((h, idx) => (
                <div className="hour-col" key={h.time}>
                  <div className="hour-time">{h.time}</div>
                  <div className="hour-icon">{h.icon}</div>
                  <div className="hour-temp">{h.temp}°</div>
                </div>
              ))}
            </div>
            {/* WEEKLY */}
            <div className="weather-card-bar weather-week-row">
              {week.map((d, i) => (
                <div className="week-col" key={d.day}>
                  <div className="week-d">{d.day}</div>
                  <div className="week-i">{d.icon}</div>
                  <div className="week-t">{d.temp}</div>
                </div>
              ))}
            </div>
            {/* EXTENDED FORECAST */}
            <div className="weather-card-shaded">
              {extended.map((row, i) => (
                <div className="wx-extend-row" key={row.day}>
                  <div>{row.day}</div>
                  <div className="wx-extend-icon">{row.icon}</div>
                  <div className="wx-extend-high">{row.hi}</div>
                  <div className="wx-extend-low">{row.low}</div>
                </div>
              ))}
              <div className="show-more-link">Show more</div>
            </div>
          </div>
        )}
        {/* FORECAST */}
        {tab === 1 && (
          <div>
            <div className="weather-card-bar weather-week-row">
              {week.map((d, i) => (
                <div className="week-col" key={d.day}>
                  <div className="week-d">{d.day}</div>
                  <div className="week-i">{d.icon}</div>
                  <div className="week-t">{d.temp}</div>
                </div>
              ))}
            </div>
            <div className="forecast-card">
              <div className="forecast-chart-label">Average: <b>28%</b></div>
              <div className="forecast-mini-bar-chart">
                {chartData.map((val, idx) => (
                  <div
                    className="forecast-mini-bar"
                    key={idx}
                    style={{ height: `${val * 1.5}px` }}
                  ></div>
                ))}
              </div>
              <div className="forecast-minute-row">
                <span>See minute-by-minute forecasts</span>
                <button className="forecast-next-btn">&gt;</button>
              </div>
              {alerts.map((a, i) => (
                <div className="forecast-alert-row" key={i}>
                  <div style={{ fontSize: 19, marginRight: 6 }}>{a.icon}</div>
                  <div>
                    <span className="fw-bold">{a.title}</span>
                    <span className="d-block" style={{ color: "#999", fontSize: 13 }}>
                      {a.temp} &nbsp; {a.wind}
                    </span>
                  </div>
                  <span className="fw-bold">{a.rain}</span>
                </div>
              ))}
              <div className="forecast-additional-row">
                <div>Humidity: <b>74%</b></div>
                <div>UV Index: <b>5 (Moderate)</b></div>
                <div>Visibility: <b>10 km</b></div>
              </div>
            </div>
          </div>
        )}
        {/* PRECIPITATION */}
        {tab === 2 && (
          <div>
            <div className="precipitation-card">
              <div className="precipitation-graph-title">Precipitation</div>
              <div className="precipitation-bar-graph">
                {precBars.map((v, idx) => (
                  <div key={idx} className="precip-bar-graph-col">
                    <div
                      className="precip-bar-graph-bar"
                      style={{ height: `${v * 1.5}px` }}
                    ></div>
                    <div className="precip-bar-graph-label">{v}%</div>
                  </div>
                ))}
              </div>
              <div className="precipitation-alert-title">Precipitation</div>
              {alerts.map((a, i) => (
                <div className="forecast-alert-row" key={i}>
                  <div style={{ fontSize: 19, marginRight: 6 }}>{a.icon}</div>
                  <div>
                    <span className="fw-bold">{a.title}</span>
                    <span className="d-block" style={{ color: "#999", fontSize: 13 }}>
                      {a.temp} &nbsp; {a.wind}
                    </span>
                  </div>
                  <span className="fw-bold">{a.rain}</span>
                </div>
              ))}
              <div className="precip-additional-row">
                <div>Rain Probability: <b>45%</b></div>
                <div>Snow: <b>0%</b></div>
                <div>Dew Point: <b>19°C</b></div>
              </div>
            </div>
          </div>
        )}
        {/* RADAR */}
        {tab === 3 && (
          <div>
            <div className="weather-panel">
              <div className="gm-header">Radar</div>
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.934413192477!2d88.43105831495438!3d22.713523985111287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02a0fd815acc47%3A0x71ef5d984b6f0f3f!2sSonepur%2C%20Odisha!5e0!3m2!1sen!2sin!4v1665498721228!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: "13px" }}
                allowFullScreen
                loading="lazy"
              />
              <div className="radar-placeholder">Live Radar Powered by Google Maps</div>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}