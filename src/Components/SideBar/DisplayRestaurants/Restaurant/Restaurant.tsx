import React, {useEffect, useState, memo, createContext, Dispatch, SetStateAction} from 'react';
import RestaurantImage from './RestaurantImage';
import {useDrag, useDrop} from 'react-dnd';
import { getEmptyImage } from 'react-dnd-html5-backend';
import {useTypedSelector, useTypedDispatch} from '~/Store';
import {Restaurant as RestaurantType} from '~/Common/Types';
import RightClickMenu from '~/Common/Components/RightClickMenu';
import UpdateTimesVisitedDialog from './UpdateTimesVisitedDialog';
import {ChangeTheme} from '~/Common/Functions';
import * as styles from './styles.module.css';

type Item = {
    id: string,
    rank: number
}

interface Props extends RestaurantType {
    option: string
};  

const OpenDialogContext = createContext('OpenDialogContext');

function Restaurant({id, latitude, longitude, name, city, country, category, rank, visited, option} : Props ) {
    const dispatch = useTypedDispatch();  
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const currentItemBeingHovered = useTypedSelector<string>(state => state.restaurant.currentItemBeingHovered); 
    const [{isDragging}, drag, preview] = useDrag({
        type: 'restaurant',
        item: () => ({
            id, rank, latitude, longitude, name, city, country, category
        }),
        canDrag: () => {
            return rank !== Infinity;
        },
        isDragging: (monitor) => {
            const itemBeingDragged = monitor.getItem();
            return id === itemBeingDragged.id;
        },
        collect: (monitor) => ({
            isDragging: monitor.isDragging()
        })
    });

    const [, drop] = useDrop<Item>({
        accept: 'restaurant',
        hover: (draggedItem) => {
            const draggedItemId = draggedItem.id
            const currentItemId = id;

            if(currentItemId === currentItemBeingHovered)
                return;

            const draggedItemRank = draggedItem.rank;
            const currentItemRank = rank;

            draggedItem.rank = rank;             
            dispatch({type: 'UPDATE_ITEM_BEING_HOVERED', payload: {id: currentItemId}});
            dispatch({type: 'REARRANGE_RESTAURANTS', payload: {draggedItem: {id: draggedItemId, rank: draggedItemRank}, currentItem: {id: currentItemId, rank: currentItemRank}}});
    
        },
        drop: () => {
            dispatch({type: 'UPDATE_ITEM_BEING_HOVERED', payload: {id: ''}});
        }
    });
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const {latitude : selectedLat, longitude: selectedLon} = useTypedSelector<{latitude: number, longitude: number}>(state => state.restaurant.selectedRestaurant);


    const handleClick = () => {
        dispatch({type: 'SELECT_RESTAURANT', payload: {latitude, longitude}});
        dispatch({type: 'UPDATE_CENTER', payload: {latitude, longitude}});
    }

    const handleDescendingColor = () : Record<string, string> => {
        return theme === 'light' ? {color: `hsl(0 0% calc(${rank} * 10%))`} : {color: `hsl(0 0% ${100 - (rank * 3)}%)`}
    }

    const handleSelectedStyles = () : Record<string, string> => {
        if(longitude === selectedLon && latitude === selectedLat)
            return theme === 'light' ? 
                    {backgroundColor: 'rgba(249, 162, 0, 0.2)', borderColor: 'rgba(166, 108, 0, 0.5)'} : 
                    {backgroundColor: 'rgba(249, 162, 0, 0.4)', borderColor: 'rgba(166, 108, 0, 0.7)'}
        else
            return {backgroundColor: '', borderColor: ''};    
    }

    const handleSelectedNumberStyles = () : Record<string, string> => {
        if(longitude === selectedLon && latitude === selectedLon)
            return theme === 'light' ? {color: 'rgb(0, 119, 0)'} : {color: '#00ce00'};
        else
            return {};
    }


    useEffect(() => {
        preview(getEmptyImage())
    }, [preview])


    return(
        <RightClickMenu restaurantId={id} latitude={latitude} longitude={longitude} option={option} setOpenDialog={setOpenDialog as Dispatch<SetStateAction<boolean | CallableFunction>>}>
            <article 
                className={styles.restaurant} 
                onClick={handleClick}
                style={isDragging ? {opacity: 0, ...handleSelectedStyles()} : {opacity: 1, ...handleSelectedStyles()}}
                ref={(ref) => {drag(drop(ref))}}
                >
                {option === 'ranked' && 
                    <p className={styles.restaurant_number} style={handleDescendingColor()}>
                        <span style={handleSelectedNumberStyles()}>{rank}</span>
                    </p>}
                <RestaurantImage name={name}/> 
                <h2 className={ChangeTheme(styles, 'restaurant_title', theme)}>
                    {name}
                </h2>
                <div className={styles.restaurant_category}>
                    {category}
                </div>
                <p className={ChangeTheme(styles, 'restaurant_city', theme)}>
                    {city} - been {visited}x
                </p>
                <div className={ChangeTheme(styles, 'restaurant_currency', theme)}>
                    $$$$
                </div>
                {false && 
                    <p className={ChangeTheme(styles, 'restaurant_toppick', theme)}>
                        Top Pick
                    </p>}
            </article>      
            <UpdateTimesVisitedDialog openDialog={openDialog} setOpenDialog={setOpenDialog} restaurantId={id}/>      
        </RightClickMenu>
    )
}

export {OpenDialogContext};

export default memo(Restaurant);