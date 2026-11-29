import {useState, useEffect, Dispatch, SetStateAction} from 'react';
import {useTypedSelector} from '~/Store';
import {Restaurants, Markers} from '~/Common/Types';

export default function useRestaurants<T>(allRestaurants : T) : [T, Dispatch<SetStateAction<T>>]{
    const [displayRestaurants, setDisplayRestaurants] = useState<T>(allRestaurants);
    const search = useTypedSelector<string>(state => state.search.search);
    const category = useTypedSelector<string>(state => state.restaurant.selectedCategory);


    const filterSearch = (restaurants: T) : T => {
        return restaurants.filter((restaurant) => {
            const name = restaurant.name.toLowerCase().replaceAll(/[^a-zA-Z]/g, '');
            const city = restaurant.city.toLowerCase();
            const country = restaurant.city.toLowerCase();

            return name.startsWith(search.toLowerCase()) || city.startsWith(search.toLowerCase()) || country.startsWith(search.toLowerCase());
        });
    }

    const filterCategory = (restaurants: T) => {
        return restaurants.filter((restaurant) => {
            return restaurant.category === category
        });
    }

    useEffect(() => {
        if(!search) {
            if(category === 'All')
                return setDisplayRestaurants(allRestaurants);
            else
                return setDisplayRestaurants(filterCategory(allRestaurants));
        };
    
        let filteredRestaurants : T = [];
        
        if(category === 'All')
            filteredRestaurants = filterSearch(allRestaurants);
        else
            filteredRestaurants = filterSearch(filterCategory(allRestaurants))

        setDisplayRestaurants(filteredRestaurants);
    }, [search, allRestaurants]);

    useEffect(() => {
        if(category === 'All') {
            if(!search)
                return setDisplayRestaurants(allRestaurants);
            else
                return setDisplayRestaurants(filterSearch(allRestaurants));
        }

        let restaurants = [];
        if(!search)
            restaurants = filterCategory(allRestaurants);
        else
            restaurants = filterCategory(filterSearch(allRestaurants));

        setDisplayRestaurants(restaurants);
    }, [category]);


    return [displayRestaurants, setDisplayRestaurants];
}