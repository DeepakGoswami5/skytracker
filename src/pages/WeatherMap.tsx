import MapSearch from "../components/MapSearch";
import { MapContainer, TileLayer } from "react-leaflet";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";

interface WeatherData {
    temperature: number;
    windspeed: number;
    weathercode: number;
    time: string;
}

export default function WeatherMap() {
    const [coords, setCoords] = useState<[number, number] | null>(null);
    const [weather, setWeather] = useState<WeatherData | null>(null);

    // Fetch weather when coords change
    useEffect(() => {
        if (!coords) return;

        const fetchWeather = async () => {
            try {
                const res = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${coords[0]}&longitude=${coords[1]}&current_weather=true`
                );
                const data = await res.json();
                setWeather(data.current_weather);
            } catch (error) {
                console.error("Error fetching weather:", error);
            }
        };

        fetchWeather();
    }, [coords]);

    return (
        <div style={{ height: "100vh" }}>
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                <MapSearch onResult={(lat, lng) => setCoords([lat, lng])} />
            </MapContainer>

            {/* Weather overlay */}
            {weather && (
                <div
                    style={{
                        position: "absolute",
                        bottom: 20,
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "white",
                        padding: "1rem",
                        borderRadius: "8px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                        zIndex: 1000,
                    }}
                >
                    <h3>Current Weather</h3>
                    <p>🌡 {weather.temperature}°C</p>
                    <p>💨 {weather.windspeed} km/h</p>
                    <p>🕒 {new Date(weather.time).toLocaleTimeString()}</p>
                </div>
            )}
        </div>
    );
}
