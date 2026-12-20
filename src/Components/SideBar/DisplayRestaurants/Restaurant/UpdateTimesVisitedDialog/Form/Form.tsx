import React, {SubmitEvent, useState, ChangeEvent, Dispatch, SetStateAction} from 'react';
import { useTypedDispatch } from '~/Store';
import { ChangeTheme } from '~/Common/Functions';
import { useTypedSelector } from '~/Store';
import * as styles from './styles.module.css';

type Props = {
    restaurantId: string,
    setOpenDialog: Dispatch<SetStateAction<boolean>>
}

function Form({restaurantId, setOpenDialog} : Props) {
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const [visited, setVisited] = useState<number>(1);
    const dispatch = useTypedDispatch();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const input = e.target as HTMLInputElement;
        const value = Number(input.value);
        setVisited(value);
    }   

    const handleSubmit = (e: SubmitEvent) => {
        
        try{
            e.preventDefault();
            dispatch({type: 'UPDATE_TIMES_VISITED', payload: {id: restaurantId, visited}})
        }
        catch(error: any){
            const message = error.message;
            console.log(message);
        }
        finally{
            setOpenDialog(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <label className={ChangeTheme(styles, 'dialog_label', theme)} htmlFor='times'>
                Enter number of times visited:
            </label>
            <input 
                className={ChangeTheme(styles, 'dialog_input', theme)} 
                type='number' 
                min='1' 
                max='99' 
                id='times'
                value={visited}
                onChange={handleChange}
                />
            <input name='visited' type='submit' className={ChangeTheme(styles, 'dialog_submit', theme)} />
        </form>
    )
}

export default Form;