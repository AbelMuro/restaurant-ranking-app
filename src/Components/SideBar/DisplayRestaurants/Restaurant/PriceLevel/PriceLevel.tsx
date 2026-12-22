import React, {useMemo} from 'react';
import icons from './icons';
import { useTypedSelector } from '~/Store';
import {ChangeTheme} from '~/Common/Functions';
import * as styles from './styles.module.css';

type Props = {
    level: number
}

function PriceLevel({level = 3} : Props) {
    const theme = useTypedSelector<string>(state => state.theme.theme);

    const dollars = useMemo(() => {
        const currentDollars = [];
        for(let i = 0; i < level; i++){
            currentDollars.push(<img className={ChangeTheme(styles, 'dollar', theme)}/>)
        }

        for(let i = level; i < 5; i++){
            currentDollars.push(<img className={ChangeTheme(styles, 'empty_dollar', theme)}/>)
        }

        return currentDollars
    }, [level, theme])

    return (
        <div className={ChangeTheme(styles, 'restaurant_currency', theme)}>
            {dollars}
        </div>
    )
}

export default PriceLevel;