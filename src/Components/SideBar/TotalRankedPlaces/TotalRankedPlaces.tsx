import React, {useMemo} from 'react';
import { ChangeTheme } from '~/Common/Functions';
import {Restaurants} from '~/Common/Types';
import { useTypedSelector } from '~/Store';
import * as styles from './styles.module.css';

function TotalRankedPlaces() {
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const rankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.rankedRestaurants);
    const unRankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.unRankedRestaurants);

    const total = useMemo(() => {
        return rankedRestaurants.length + unRankedRestaurants.length;
    }, [rankedRestaurants, unRankedRestaurants]);


    return (
        <p className={ChangeTheme(styles, 'places', theme)}>
            {total} places &middot; {rankedRestaurants.length} ranked
        </p>
    )
}

export default TotalRankedPlaces;