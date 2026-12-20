import React, {useState, Dispatch, SetStateAction} from 'react';
import { useTypedSelector } from '~/Store';
import { ChangeTheme } from '~/Common/Functions';
import Form from './Form';
import * as styles from './styles.module.css';

type Props = {
    openDialog: boolean,
    setOpenDialog: Dispatch<SetStateAction<boolean>>,
    restaurantId: string
}

function UpdateTimesVisitedDialog({openDialog, setOpenDialog, restaurantId} : Props) {
    const theme = useTypedSelector<string>(state => state.theme.theme);

    const handleOpen = () => {
        setOpenDialog(!openDialog);
    }

    return openDialog && (         
        <section className={styles.overlay}>
            <dialog className={ChangeTheme(styles, 'dialog', theme)} open={true}>
                <button className={ChangeTheme(styles, 'dialog_close', theme)} onClick={handleOpen}>
                    <img className={ChangeTheme(styles, 'dialog_icon', theme)}/>
                </button>
                <Form restaurantId={restaurantId} setOpenDialog={setOpenDialog}/>
            </dialog>           
        </section>                 
    )
}

export default UpdateTimesVisitedDialog;