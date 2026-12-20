export type Restaurant = {
    id: string,
    latitude: number, 
    longitude: number, 
    name: string, 
    city: string, 
    country: string, 
    category: string,
    rank: number,
    visited: number
};

export type Restaurants = Array<Restaurant>;

export type Marker = {
    latitude : number, 
    longitude : number, 
    name : string, 
    city : string, 
    country : string, 
    category : string
}

export type Markers = Array<Marker>;

export type Coordinates = {latitude: number, longitude: number}