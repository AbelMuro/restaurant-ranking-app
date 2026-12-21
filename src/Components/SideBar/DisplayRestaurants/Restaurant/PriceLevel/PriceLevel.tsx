import React from 'react';
import { useTypedSelector } from '~/Store';
import {ChangeTheme} from '~/Common/Functions';
import * as styles from './styles.module.css';

function PriceLevel() {
    const theme = useTypedSelector<string>(state => state.theme.theme);

    return (
        <div className={ChangeTheme(styles, 'restaurant_currency', theme)}>
            $$$$
        </div>
    )
}

export default PriceLevel;