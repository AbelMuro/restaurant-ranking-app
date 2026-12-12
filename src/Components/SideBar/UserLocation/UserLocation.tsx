import React, {useState, useEffect} from 'react';
import {ChangeTheme} from '~/Common/Functions';
import { useTypedSelector } from '~/Store';
import * as styles from './styles.module.css';

function RestaurantLocation() {
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const [location, setLocation] = useState<string>('');

    useEffect(() => {
        window.navigator.geolocation.getCurrentPosition(async (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            try{
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);

                if(response.status === 200){
                    const data = await response.json();
                    setLocation(data?.address.city);
                }

                else
                    console.log(response.status);                
            }
            catch(error : any){
                const message = error.message;
                console.log(message);
            }


        }, (error) => {
            console.log(error.message);
        })
    }, []);


    return (
        <div className={ChangeTheme(styles, 'container', theme)}>
            <div className={styles.dot}/>
            {location}
        </div>
    )
}

export default RestaurantLocation;