import {createReducer, createAction, PayloadAction} from '@reduxjs/toolkit';
import { Markers, Marker} from '~/Common/Types';

type InitialState = {
    center: {
        latitude: number,
        longitude: number,        
    }
    markers: {
        temp: Markers,
        saved: Markers,
    },
    open: boolean
}

type Coordinates = {
    latitude: number, 
    longitude: number
}

const initialState : InitialState = {
    center: {
        latitude: 0,
        longitude: 0,        
    },
    markers: {
        temp: [],
        saved: []
    },
    open: false,
}


const updateCenter = createAction<Coordinates>('UPDATE_CENTER');
const createSavedMarker = createAction<Marker>('CREATE_SAVED_MARKER');
const clearSavedMarkers = createAction('CLEAR_SAVED_MARKERS');
const createTempMarker = createAction<Marker>('CREATE_TEMP_MARKER');
const clearTempMarkers = createAction('CLEAR_TEMP_MARKERS');
const deleteSavedMarker = createAction<Coordinates>('DELETE_SAVED_MARKER');
const displayInput = createAction('DISPLAY_INPUT');

const MapReducer = createReducer(initialState, (builder) => {
    builder
        .addCase(updateCenter, (state, action : PayloadAction<Coordinates>) => {
            state.center = {
                latitude : action.payload.latitude,
                longitude: action.payload.longitude,
            };
        })
        .addCase(createSavedMarker, (state, action: PayloadAction<Marker>) => {
            const latitude = action.payload.latitude;
            const longitude = action.payload.longitude;
            const name = action.payload.name;
            const city = action.payload.city;
            const country = action.payload.country;
            const category = action.payload.category;

            state.markers.saved.push({latitude, longitude, name, city, country, category});
        })
        .addCase(createTempMarker, (state, action: PayloadAction<Marker>) => {
            const latitude = action.payload.latitude;
            const longitude = action.payload.longitude;
            const name = action.payload.name;
            const city = action.payload.city;
            const country = action.payload.country;
            const category = action.payload.category;

            state.markers.temp.push({latitude, longitude, name, city, country, category});
        })
        .addCase(displayInput, (state) => {
            state.open = !state.open;
        })
        .addCase(clearTempMarkers, (state) => {
            state.markers.temp = [];
        })
        .addCase(clearSavedMarkers, (state) => {
            state.markers.saved = [];
        })
        .addCase(deleteSavedMarker, (state, action: PayloadAction<Coordinates>) => {
            const lat = action.payload.latitude;
            const long = action.payload.longitude;
            const newSavedMarkers = state.markers.saved.filter((marker) => marker.latitude !== lat && marker.longitude !== long);
            state.markers.saved = newSavedMarkers;

        })
});

export default MapReducer;
