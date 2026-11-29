import React, {ReactNode, MouseEvent, useState, useRef, useEffect} from 'react';
import {motion} from 'framer-motion';
import { Restaurant } from '~/Common/Types';
import { useTypedDispatch, useTypedSelector } from '~/Store';
import * as styles from './styles.module.css';

type Props = {
    children: ReactNode,
    restaurantId: string,
    rank: number | null
}

function RightClickMenu({children, restaurantId, rank}: Props) {
    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const dispatch = useTypedDispatch();
    const restaurant = useTypedSelector<Restaurant>(state => {
        if(rank)
            return state.restaurant.rankedRestaurants.filter(restaurant => restaurant.id === restaurantId)[0];
        else
            return state.restaurant.unRankedRestaurants.filter(restaurant => restaurant.id === restaurantId)[0];
    })

    const handleRightClick = (e: MouseEvent) => {
        e.preventDefault();
        setOpenMenu(true);
    }

    const handleClick = (e: PointerEvent)=> {
        setOpenMenu(false);
    }
    
    const handleRestaurant = () => {
        dispatch({type: 'RANK_RESTAURANT', payload: {id: restaurantId}});
    }

    const handleDelete = () => {
        dispatch({type: 'DELETE_RANKED_RESTAURANT', payload: {id: restaurantId}});
        dispatch({type: 'DELETE_SAVED_MARKER', payload: {latitude: restaurant.latitude, longitude: restaurant.longitude}});
    }

    useEffect(() => {
        document.addEventListener('click', handleClick);

        return () => {
            document.removeEventListener('click', handleClick);
        }
    }, [])


    return (
            <motion.section className={styles.container} onContextMenu={handleRightClick} layout>
                {children}
                {openMenu && 
                    <div className={styles.contextMenu}>
                        {
                        restaurant.rank === null ? 
                            <button className={styles.option} onClick={handleRestaurant}>
                                Move to Ranked Restaurants?
                            </button> : 
                            <button className={styles.option} onClick={handleDelete}>
                                Delete?
                            </button>
                        }
                    </div>
                }
            </motion.section>    
    )
}

export default RightClickMenu;