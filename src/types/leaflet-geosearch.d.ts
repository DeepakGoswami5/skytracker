declare module "leaflet-geosearch" {
    import * as L from "leaflet";

    export interface GeoSearchControlOptions extends L.ControlOptions {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        provider: any;
        style?: "bar" | "button";
        autoComplete?: boolean;
        autoCompleteDelay?: number;
        showMarker?: boolean;
        showPopup?: boolean;
    }

    export class GeoSearchControl extends L.Control {
        constructor(options: GeoSearchControlOptions);
    }

    export class OpenStreetMapProvider {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        constructor(options?: any);
    }
}
