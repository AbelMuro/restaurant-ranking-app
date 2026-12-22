import React, {memo, useEffect} from 'react';
import {useRestaurants} from '~/Common/Hooks';
import { useTypedSelector, useTypedDispatch } from '~/Store';
import {Coordinates, Markers, Marker as MarkerType, Restaurants} from '~/Common/Types';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import {v4 as uuid} from 'uuid';
import ReCenterMap from './ReCenterMap';
import 'leaflet/dist/leaflet.css';
import icons from './icons';
import * as styles from './styles.module.css';
import { Icon } from 'leaflet';
import './styles.css';

const countryToNationality : Record<string, string> = {
  "United States": "American",
  "United Kingdom": "British",
  "Italy": "Italian",
  "France": "French",
  "Germany": "German",
  "Spain": "Spanish",
  "Portugal": "Portuguese",
  "Netherlands": "Dutch",
  "Switzerland": "Swiss",
  "Austria": "Austrian",
  "Belgium": "Belgian",
  "Ireland": "Irish",
  "Norway": "Norwegian",
  "Sweden": "Swedish",
  "Finland": "Finnish",
  "Denmark": "Danish",
  "Poland": "Polish",
  "Czechia": "Czech",
  "Greece": "Greek",
  "Turkey": "Turkish",
  "Russia": "Russian",
  "Ukraine": "Ukrainian",
  "China": "Chinese",
  "Japan": "Japanese",
  "South Korea": "South Korean",
  "North Korea": "North Korean",
  "India": "Indian",
  "Pakistan": "Pakistani",
  "Bangladesh": "Bangladeshi",
  "Sri Lanka": "Sri Lankan",
  "Thailand": "Thai",
  "Vietnam": "Vietnamese",
  "Philippines": "Filipino",
  "Indonesia": "Indonesian",
  "Malaysia": "Malaysian",
  "Singapore": "Singaporean",
  "Australia": "Australian",
  "New Zealand": "New Zealander",
  "Canada": "Canadian",
  "Mexico": "Mexican",
  "Brazil": "Brazilian",
  "Argentina": "Argentine",
  "Chile": "Chilean",
  "Colombia": "Colombian",
  "Peru": "Peruvian",
  "Venezuela": "Venezuelan",
  "South Africa": "South African",
  "Saudi Arabia": "Saudi",
  "United Arab Emirates": "Emirati",
  "Israel": "Israeli",
  "Egypt": "Egyptian",
  "Morocco": "Moroccan",
  "Nigeria": "Nigerian",
  "Kenya": "Kenyan",
};

function Map() {
    const latitude = useTypedSelector<number>(state => state.map.center.latitude);
    const longitude = useTypedSelector<number>(state => state.map.center.longitude);
    const tempMarkers = useTypedSelector<Markers>(state => state.map.markers.temp);
    const savedMarkers = useTypedSelector<Markers>(state => state.map.markers.saved);
    const selectedMarker = useTypedSelector<Coordinates>(state => state.restaurant.selectedRestaurant);
    const rankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.rankedRestaurants);
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const dispatch = useTypedDispatch();
    const [displayMarkers] = useRestaurants<Markers>(savedMarkers);    

    const numberedMarker = (rank: Number | null, markerType: string, latitude: number, longitude: number) : ReturnType<typeof L.divIcon>=> {
        return L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="marker_container">
                    <span class="marker_number">
                        ${rank ? rank : ''}
                    </span>
                    <img src="${selectMarker(markerType, latitude, longitude)}" alt="Marker that shows position on a map"/>
                </div>
            `,
            iconAnchor: [0, 0],
            popupAnchor: [10, 10],
            shadowSize: [68, 95],
            shadowAnchor: [22, 94]
        })
    }

    const getRank = (latitude: number, longitude: number) : number | null => {
        for(let i = 0; i < rankedRestaurants.length; i++){
            if(latitude === rankedRestaurants[i].latitude && longitude === rankedRestaurants[i].longitude)
                return rankedRestaurants[i].rank;
        }
        return null;
    }

    const createSavedMarker = (restaurant: MarkerType) => {
        const latitude = restaurant.latitude;
        const longitude = restaurant.longitude;
        const name = restaurant.name;
        const city = restaurant.city;
        const country = restaurant.country;
        const category = restaurant.category;
        const visited = 0;
        const id = uuid();
        const rank = Infinity;
        dispatch({type: 'CREATE_SAVED_MARKER', payload: {latitude, longitude, name, city, country, category, rank, id}});
        dispatch({type: 'UPDATE_UNRANKED_RESTAURANTS', payload: {latitude, longitude, name, city, country, category, rank, id, visited}});
        dispatch({type: 'CLEAR_TEMP_MARKERS'});
    };

    const handleSavedMarkerClick = (latitude: number, longitude: number) => {
        dispatch({type: 'SELECT_RESTAURANT', payload: {latitude, longitude}});
        dispatch({type: 'UPDATE_CENTER', payload: {latitude, longitude}});
    };

    const selectMarker = (typeMarker: string, latitude: number, longitude: number) => {
        if(selectedMarker.latitude === latitude && selectedMarker.longitude === longitude)
            return icons['selectedMarker'];
        else
            return icons[`${typeMarker}Marker`];
    };

    return (
        <section style={{filter: theme === 'dark' ? 'invert(100%)' : ''}} className={styles.section}>   
            <MapContainer className={styles.container} center={[latitude, longitude]} zoom={13}>
                <TileLayer url={'https://tile.openstreetmap.org/{z}/{x}/{y}.png'} />
                {
                    tempMarkers.map((marker) => {
                        const latitude = marker.latitude;
                        const longitude = marker.longitude;
                        const name = marker.name;
                        const city = marker.city;
                        const country = marker.country;
                        const countrySynonym = countryToNationality[country];
                
                        return (
                            <Marker 
                                key={`${latitude} ${longitude}`}
                                position={[latitude, longitude]} 
                                eventHandlers={{
                                    click: () => createSavedMarker({latitude, longitude, name, city, country, category: countrySynonym}),
                                }}
                                icon={new Icon({
                                    iconUrl: selectMarker('temp', latitude, longitude),
                                    iconSize: [50, 50],
                                    iconAnchor: [0, 0],
                                    popupAnchor: [-3, -76],
                                    shadowSize: [68, 95],
                                    shadowAnchor: [22, 94]
                                })}
                                >
                                <Tooltip direction={'top'} opacity={1} offset={[10, 0]}>
                                    <div className={styles.popup}>
                                        <p>
                                            Name: {name}
                                        </p>
                                        <p>
                                            City: {city}
                                        </p>
                                        <p>
                                            Country: {country}
                                        </p>
                                    </div>
                                </Tooltip>
                            </Marker>
                        )
                    })
                }
                {
                    displayMarkers.map((marker) => {
                        const latitude = marker.latitude;
                        const longitude = marker.longitude;
                        const name = marker.name;
                        const city = marker.city;
                        const country = marker.country;
                        const rank = getRank(latitude, longitude);

                        return (
                            <Marker 
                                key={`${latitude} ${longitude}`}
                                position={[latitude, longitude]}
                                eventHandlers={{
                                    click: () => handleSavedMarkerClick(latitude, longitude)
                                }}
                                icon={numberedMarker(rank, rank ? 'saved' : 'wantToTry', latitude, longitude)}
                                >
                                <Popup>
                                    <div className={styles.popup}>
                                        <p>
                                            Name: {name}
                                        </p>
                                        <p>
                                            City: {city}
                                        </p>
                                        <p>
                                            Country: {country}
                                        </p>
                                    </div>
                                </Popup>
                            </Marker>
                        )
                    })
                }
                <ReCenterMap latitude={latitude} longitude={longitude}/>
            </MapContainer>  
        </section>    
    )

}

export default memo(Map);