import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import "leaflet-geosearch/dist/geosearch.css";

export default function MapSearch({ onResult }: { onResult: (lat: number, lng: number) => void }) {
    const map = useMap();

    useEffect(() => {
        const provider = new OpenStreetMapProvider();

        const searchControl = new GeoSearchControl({
            provider: provider,
            style: "bar",
            autoComplete: true,
            autoCompleteDelay: 250,
            showMarker: true,
            showPopup: false,
        });

        map.addControl(searchControl);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        map.on("geosearch/showlocation", (result: any) => {
            const { y, x } = result.location;
            onResult(y, x);
        });

        return () => {
            map.removeControl(searchControl);
        };
    }, [map, onResult]);

    return null;
}
