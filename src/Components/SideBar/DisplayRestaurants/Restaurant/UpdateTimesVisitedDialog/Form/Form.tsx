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

    const handleArrowUp = () => {
        if(visited < 99)
            setVisited(visited + 1)
    }

    const handleArrowDown = () => {
        if(visited > 1)
            setVisited(visited - 1);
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
            <fieldset className={styles.input_container}>
                <input 
                    className={ChangeTheme(styles, 'dialog_input', theme)} 
                    type='number' 
                    min='1' 
                    max='99' 
                    id='times'
                    value={visited}
                    onChange={handleChange}
                    />      
                    <button className={styles.arrow_button_up} type='button' onClick={handleArrowUp}>
                        <img className={styles.arrow_icon}/>    
                    </button>  
                    <button className={styles.arrow_button_down} type='button' onClick={handleArrowDown}>
                        <img className={styles.arrow_icon}/>    
                    </button>             
            </fieldset>

            <input name='visited' type='submit' className={ChangeTheme(styles, 'dialog_submit', theme)} />
        </form>
    )
}

export default Form;