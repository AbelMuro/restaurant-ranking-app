import React, {useState, useEffect} from 'react';
import {useTypedSelector, useTypedDispatch} from '~/Store';
import {motion} from 'framer-motion';
import {Restaurants} from '~/Common/Types';
import {ChangeTheme} from '~/Common/Functions';
import * as styles from './styles.module.css';

type Props = {
    restaurants: Restaurants
}

function Categories({restaurants} : Props) {
    const [categories, setCategories] = useState<Array<string>>([]);
    const theme = useTypedSelector<string>(state => state.theme.theme);
    const [category, setCategory] = useState<string>('All');
    const dispatch = useTypedDispatch();

    const variants = {
        hidden: {opacity: 0, x: 40},
        show: (i : number) => ({
            opacity: 1,
            x: 0,
            transition: {
                delay: i * 0.3
            }
        }),
        exit: {opacity: 0}
    }

    const handleCategory = (category : string) => {
        setCategory(category);
    }

    const handleStyledCategory = (currentCategory : string) : Record<string, string> => {
        if(currentCategory === category)
            return {backgroundColor: theme === 'light' ? '#018801' : '#00bc00', color: 'white'};
        else
            return {};
    }

    useEffect(() => {
        let allCategories = restaurants.map((restaurant) => {
            return restaurant.category;
        });

        allCategories = [...new Set(allCategories)];
        setCategories(allCategories);

    }, [restaurants])

    useEffect(() => {
        dispatch({type: 'UPDATE_CATEGORY', payload: {category}});
    }, [category])

    return(
        <motion.section 
            className={styles.container} 
            layout>
            {categories.length !== 0 && 
                <motion.div 
                    className={ChangeTheme(styles, 'category', theme)} 
                    onClick={() => handleCategory('All')}
                    style={handleStyledCategory('All')}
                    initial={{opacity: 0, x: 40}}
                    animate={{opacity: 1, x: 0}}
                    >
                    All
                </motion.div>}

            {
                categories.map((category, i) => {
                    return (            
                        <motion.div 
                            className={ChangeTheme(styles, 'category', theme)} 
                            onClick={() => handleCategory(category)}
                            style={handleStyledCategory(category)}
                            custom={i + 1}
                            initial={'hidden'}
                            animate={'show'}
                            key={category}
                            variants={variants}
                            >
                            {category}
                        </motion.div>
                    );
                })
            }
        </motion.section>
    )
}

export default Categories;