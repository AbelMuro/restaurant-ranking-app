import React, {useMemo} from 'react';
import * as styles from './styles.module.css';

type Props = {
    option: string
}

function DisplayEmptyMessage({option} : Props) {
    const message = useMemo(() => {
        if(option === 'ranked')
            return 'You have no ranked restaurants.';
        else if(option === 'want to try')
            return 'You are not watching any restaurants.';
        else
            return 'No restaurant matches your search query';
    }, [option])

    return (
        <p className={styles.message}>
            {message}
        </p>
    );
}

export default DisplayEmptyMessage;