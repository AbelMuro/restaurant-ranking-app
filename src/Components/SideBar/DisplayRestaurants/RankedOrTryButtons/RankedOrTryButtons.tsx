import React, {SetStateAction, useEffect, Dispatch, useRef} from 'react';
import {ChangeTheme} from '~/Common/Functions'
import {Restaurants, Restaurant} from '~/Common/Types';
import { useTypedSelector } from '~/Store';
import {motion} from 'framer-motion';
import * as styles from './styles.module.css';

type Props = {
    option: string
    setOption: Dispatch<SetStateAction<string>>
}

function RankedOrTryButtons({option, setOption} : Props) {
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const rankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.rankedRestaurants);
    const unRankedRestaurants = useTypedSelector<Restaurants>(state => state.restaurant.unRankedRestaurants);
    const skipFirstRender = useRef<boolean>(true);

    const handleOption = (option: string) => {
        setOption(option);
    }

    const handleSelectedStyles = (currentOption : string) : Record<string, number> => {
        if(currentOption === option)
            return {fontWeight: 800}
        else
            return {};
    };

    useEffect(() => {
        if(skipFirstRender.current){
            skipFirstRender.current = false;
            return;
        };

        setOption('want to try');

    }, [unRankedRestaurants])

    return(
        <motion.div className={styles.container} layout>
            <button className={ChangeTheme(styles, 'button', theme)} onClick={() => handleOption('ranked')}>
                <span style={handleSelectedStyles('ranked')}>
                    Ranked
                </span> &nbsp;
                {rankedRestaurants.length}
                {option === 'ranked' && <motion.div layoutId='underline' className={styles.underline}/>}
            </button>
            <button className={ChangeTheme(styles, 'button', theme)} onClick={() => handleOption('want to try')}>
                <span style={handleSelectedStyles('want to try')}>
                    Want to try
                </span> &nbsp;
                    {unRankedRestaurants.length}
                {option === 'want to try' && <motion.div layoutId='underline' className={styles.underline}/>}
            </button>
            <hr/>
        </motion.div>
    )
}

export default RankedOrTryButtons;