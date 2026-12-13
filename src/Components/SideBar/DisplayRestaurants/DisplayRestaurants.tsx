import React, {useState, useRef, useEffect} from 'react';
import {motion, AnimatePresence, LayoutGroup} from 'framer-motion';
import { useTypedSelector } from '~/Store';
import { Restaurants} from '~/Common/Types';
import RankedOrTryButtons from './RankedOrTryButtons';
import AddPlaceInput from './AddPlaceInput';
import Categories from './Categories';
import Restaurant from './Restaurant';
import {DndProvider} from 'react-dnd';
import {HTML5Backend} from 'react-dnd-html5-backend';
import Snapshot from './Snapshot';
import DisplayEmptyMessage from './DisplayEmptyMessage';
import * as styles from './styles.module.css';

function DisplayRestaurants() {
    const [option, setOption] = useState<string>('ranked');
    const unRankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.unRankedRestaurants);
    const rankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.rankedRestaurants);
    const allRestaurants = useRef<Restaurants>([...rankedRestaurants, ...unRankedRestaurants]);
    const category = useTypedSelector<string>(state => state.restaurant.selectedCategory);
    const [currentRestaurants, setCurrentRestaurants] = useState<Restaurants>([]);
    const search = useTypedSelector<string>(state => state.search.search);
    const skipFirstSearchRender = useRef<boolean>(true);
    const skipFirstCategoryRender = useRef<boolean>(true);

    useEffect(() => {
        if(option === 'ranked')
            setCurrentRestaurants(rankedRestaurants);      
        else if(option === 'want to try')
            setCurrentRestaurants(unRankedRestaurants);
        
    }, [option, rankedRestaurants, unRankedRestaurants]);

    useEffect(() => {
        if(skipFirstSearchRender.current) {
            skipFirstSearchRender.current = false;
            return;
        }
            
        setOption('');        
        if(!search) return setCurrentRestaurants([]);

        const lowerCaseSearch = search.toLowerCase();
        const filteredRestaurants = allRestaurants.current.filter((restaurant) => {
            const name = restaurant.name.toLowerCase();
            const city = restaurant.city.toLowerCase();
            return (name.startsWith(lowerCaseSearch) || city.startsWith(lowerCaseSearch))
        });

        let reFilteredRestaurants : Restaurants = []

        filteredRestaurants.forEach((restaurant, i) => {
            reFilteredRestaurants.push({...restaurant, rank: Infinity});
        });
        setCurrentRestaurants(reFilteredRestaurants);
    }, [search])

    useEffect(() => {
        if(skipFirstCategoryRender.current){
            skipFirstCategoryRender.current = false;
            return;
        }

        if(category === 'All' && option === 'ranked')
            setCurrentRestaurants(rankedRestaurants);
        else if(category === 'All' && option === 'want to try')
            setCurrentRestaurants(unRankedRestaurants);
        else if(option === 'ranked')
            setCurrentRestaurants(rankedRestaurants.filter((restaurant) => {
                const restaurantCategory = restaurant.category;
                return restaurantCategory === category;
            }))
        else
            setCurrentRestaurants(unRankedRestaurants.filter((restaurant) => {
                const restaurantCategory = restaurant.category;
                return restaurantCategory === category;
            }))
    }, [category])

    return (
        <section className={styles.container}>
            <LayoutGroup>
                <AnimatePresence>
                    <RankedOrTryButtons option={option} setOption={setOption}/>
                    <Categories restaurants={currentRestaurants}/>
                    <AddPlaceInput/>
                    <DndProvider backend={HTML5Backend}>
                        <motion.section className={styles.restaurants} layout>
                                {
                                currentRestaurants.length !== 0 ? 
                                    currentRestaurants.map((restaurant) => {
                                    return (
                                        <motion.div layout key={restaurant.id} transition={{layout: {duration: 0.2}}}>
                                            <Restaurant {...restaurant} option={option}/>
                                        </motion.div>
                                    )
                                }) : <DisplayEmptyMessage option={option}/>
                            }  
                        </motion.section>
                        <Snapshot/>
                    </DndProvider>                    
                </AnimatePresence>
            </LayoutGroup>
        </section>
    )
}

export default DisplayRestaurants;