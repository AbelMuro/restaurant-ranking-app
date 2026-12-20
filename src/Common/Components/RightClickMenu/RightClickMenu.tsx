import React, {ReactNode, MouseEvent, useState, useEffect, Dispatch, SetStateAction} from 'react';
import { useTypedDispatch } from '~/Store';
import * as styles from './styles.module.css';

type Props = {
    children: ReactNode,
    restaurantId: string,
    longitude: number,
    latitude: number,
    option: string,
    setOpenDialog: Dispatch<SetStateAction<boolean | CallableFunction>>
}

function RightClickMenu({children, restaurantId, longitude, latitude, option, setOpenDialog}: Props) {
    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const dispatch = useTypedDispatch();

    const handleRightClick = (e: MouseEvent) => {
        e.preventDefault();
        setOpenMenu(true);
    }

    const handleVisit = () => {
        setOpenDialog((open) => {
            return !open;
        })
    }

    const handleClick = (e: PointerEvent)=> {
        setOpenMenu(false);
    }
    
    const handleRestaurant = () => {
        dispatch({type: 'RANK_RESTAURANT', payload: {id: restaurantId}});
    }

    const handleDelete = () => {
        dispatch({type: 'DELETE_RANKED_RESTAURANT', payload: {id: restaurantId}});
        dispatch({type: 'DELETE_SAVED_MARKER', payload: {latitude, longitude}});
    }

    useEffect(() => {
        document.addEventListener('click', handleClick);

        return () => {
            document.removeEventListener('click', handleClick);
        }
    }, [])


    return (
            <section 
                className={styles.container} 
                onContextMenu={handleRightClick} 
                >
                {children}
                {openMenu && 
                    <div className={styles.contextMenu}>
                        {
                        option !== 'ranked' ? 
                            <button className={styles.option} onClick={handleRestaurant}>
                                Move to Ranked Restaurants?
                            </button> : 
                            <>
                                <button className={styles.option} onClick={handleVisit}>
                                    Update times visited
                                </button>
                                <button className={styles.option} onClick={handleDelete}>
                                    Delete?
                                </button>                            
                            </>

                        }
                    </div>
                }
            </section>    
    )
}

export default RightClickMenu;