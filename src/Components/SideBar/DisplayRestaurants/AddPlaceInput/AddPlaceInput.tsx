import React, {useState, ChangeEvent, useDeferredValue, useEffect, useRef} from 'react';
import {motion} from 'framer-motion';
import { useTypedSelector, useTypedDispatch } from '~/Store';
import { ChangeTheme } from '~/Common/Functions';
import { Restaurants } from '~/Common/Types';
import * as styles from './styles.module.css';

function AddPlaceInput() {
    const [place, setPlace] = useState<string>('');
    const deferredPlace = useDeferredValue<string | any>(place, {timeoutMs: 1000});
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const open = useTypedSelector<boolean>(state => state.map.open);
    const currentLocation = useTypedSelector<{latitude: number, longitude: number}>(state => state.map.center);
    const allRestaurants = useTypedSelector<Restaurants>(state => {
        return [...state.restaurant.rankedRestaurants, ...state.restaurant.unRankedRestaurants];
    })
    const dispatch = useTypedDispatch();
    const inputRef = useRef<HTMLInputElement>(null);

    const handleBlur = () => {
        dispatch({type: 'DISPLAY_INPUT'});
    }
    
    const handleChange = (e : ChangeEvent) => {
        const input = e.target as HTMLInputElement;
        const value = input.value;
        setPlace(value);
    }

    const handleClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement;

        if(!target.classList.toString().includes('leaflet') && target.getAttribute('id') !== 'place-input')
            dispatch({type: 'DISPLAY_INPUT'});
    }

    useEffect(() => {
        if(!deferredPlace) {
            dispatch({type: 'CLEAR_TEMP_MARKERS'});
            return;
        }
            

        const fetchRequest = async () => {
            const response = await fetch(`https://api.geoapify.com/v2/places?categories=catering.fast_food&filter=circle:${currentLocation.longitude},${currentLocation.latitude},10000&name=${deferredPlace}&apiKey=${process.env.apiKey}`, {
                method: 'GET'
            });

            if(response.status === 200){
                const result = await response.json();
                result.features.forEach((feature : any) => {
                    const properties = feature.properties;
                    const name = properties.brand || properties.name;
                    const city = properties.city;
                    const country = properties.country;
                    const lat = properties.lat;
                    const lon = properties.lon;

                    if(allRestaurants.some((restaurant) => restaurant.latitude === lat && restaurant.longitude === lon)) return;
                    dispatch({type: 'CLEAR_TEMP_MARKERS'});
                    dispatch({type: 'CREATE_TEMP_MARKER', payload: {longitude: lon, latitude: lat, name, city, country, category: country}});                       
                })   
            }
            else{
                const result = await response.text();
                console.log(result);
            }

        };

        fetchRequest();
    }, [deferredPlace])

    useEffect(() => {
        return () => {
            dispatch({type: 'CLEAR_TEMP_MARKERS'});
        }
    }, [])


    useEffect(() => {
        if(!open) return;

        if(inputRef.current)
            inputRef.current.focus();
    }, [open])

    useEffect(() => {
        if(open)
            document.addEventListener('click', handleClick, {});
        else
            document.removeEventListener('click', handleClick);

        return () => {
            document.removeEventListener('click', handleClick);
        }
    }, [open])

    return open && (
        <motion.form className={styles.container} id='place-input'>
            <label className={ChangeTheme(styles, 'title', theme)}>
                Enter Restaurant:
            </label>
            <input 
                type='text' 
                value={place} 
                onChange={handleChange} 
                className={ChangeTheme(styles, 'input', theme)}
                ref={inputRef}
                />            
        </motion.form>
    );
}

export default AddPlaceInput;