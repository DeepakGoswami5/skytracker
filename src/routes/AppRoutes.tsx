import { Routes, Route } from "react-router-dom";
import About from "../pages/About";
import Navbar from "../components/Navbar";
import WeatherMap from "../pages/WeatherMap";

const AppRoutes = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<WeatherMap />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
