import React, {useState, useEffect, memo} from 'react';
import icons from './icons';
import * as styles from './styles.module.css';

type Props = {
    name: string
}

function RestaurantImage({name} : Props) {
    const [image, setImage] = useState<string>('');

    const getLogo = async (domain : string) => {
        try{
            const restaurantName = domain.replaceAll(' ', '').replaceAll(/\[^a-zA-Z0-9]/g, '');

            const response = await fetch(`https://api.brandfetch.io/v2/brands/${restaurantName}.com`, {
                headers: {
                    Authorization: `Bearer ${process.env.brandfetch}`
                }
            });

            if(response.status === 200){
                const result = await response.json();
                setImage(result.icon);
            }
            else{
                const result = await response.text();
                setImage(icons['placeholder']);
                console.log(result);
            }            
        }
        catch(error: any){
            const message = error.message;
            setImage(icons['placeholder']);
            console.log(message);
        }
    }

    useEffect(() => {
        getLogo(name);
    }, [name])


    return (<img src={image} className={styles.image}/>)
};

export default memo(RestaurantImage);