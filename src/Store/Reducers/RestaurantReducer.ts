import { createReducer, createAction, PayloadAction } from "@reduxjs/toolkit";
import {Restaurant, Restaurants, Coordinates} from '~/Common/Types';

type InitialState = {
    selectedRestaurant: Coordinates,
    allRestaurants: Restaurants,
    unRankedRestaurants: Restaurants,
    rankedRestaurants: Restaurants,
    selectedCategory: string
    total: number,
    ranked: number
}

const initialState : InitialState = {
    selectedRestaurant: {
        latitude: 0,
        longitude: 0
    },
    allRestaurants: [],
    unRankedRestaurants: [],
    rankedRestaurants: [],
    selectedCategory: 'All',
    total: 0,
    ranked: 0
}

type TotalAction = {
    total: number
}

type RankAction = {
    id: string
}

type CategoryAction = {
    category: string
}

type ReArrangeAction = {
    draggedItem: {
        id: string,
        rank: number
    },
    currentItem: {
        id: string,
        rank: number
    }
}

const updateRestaurant = createAction<Coordinates>('UPDATE_RESTAURANT');
const updateTotal = createAction<TotalAction>('UPDATE_TOTAL');
const updateUnrankedRestaurants = createAction<Restaurant>('UPDATE_UNRANKED_RESTAURANTS');
const updateCategory = createAction<CategoryAction>('UPDATE_CATEGORY');
const rankRestaurant = createAction<RankAction>('RANK_RESTAURANT');
const reArrangeRestaurants = createAction<ReArrangeAction>('REARRANGE_RESTAURANTS');
const deleteRankedRestaurant = createAction<RankAction>('DELETE_RANKED_RESTAURANT');

const restaurantReducer = createReducer(initialState, (builder) => {
    builder
        .addCase(updateRestaurant, (state, action : PayloadAction<Coordinates>) => {
            state.selectedRestaurant.latitude = action.payload.latitude;
            state.selectedRestaurant.longitude = action.payload.longitude;
        })
        .addCase(updateTotal, (state, action: PayloadAction<TotalAction>) => {
            state.total = action.payload.total;
        })
        .addCase(updateUnrankedRestaurants, (state, action: PayloadAction<Restaurant>) => {
            state.unRankedRestaurants.push(action.payload);
        })
        .addCase(updateCategory, (state, action: PayloadAction<CategoryAction>) => {
            state.selectedCategory = action.payload.category;
        })
        .addCase(rankRestaurant, (state, action: PayloadAction<RankAction>) => {
            const restaurantId = action.payload.id;
            const unRankedRestaurants = state.unRankedRestaurants;
            const rankedRestaurants = state.rankedRestaurants;
            let restaurantToRank : any = null;

            unRankedRestaurants.forEach((restaurant, i) => {
                if(restaurant.id === restaurantId)
                    restaurantToRank = unRankedRestaurants.splice(i, 1)[0];
            });

            if(restaurantToRank)
                restaurantToRank.rank = rankedRestaurants.length + 1;

            rankedRestaurants.push(restaurantToRank);

        })
        .addCase(reArrangeRestaurants, (state, action: PayloadAction<ReArrangeAction>) => {
            const allRestaurants = state.rankedRestaurants;
            const currentItem = action.payload.currentItem;
            const draggedItem = action.payload.draggedItem;

            if(currentItem.rank === draggedItem.rank) return;

            allRestaurants.forEach((restaurant) => {
                if(restaurant.id === currentItem.id){
                    restaurant.rank = draggedItem.rank;
                }
                    
                else if(restaurant.id === draggedItem.id){
                    restaurant.rank = currentItem.rank;
                } 
            });

            allRestaurants.sort((a, b) => {
                if(a.rank > b.rank)
                    return 1;
                else
                    return -1;
            });
        })
        .addCase(deleteRankedRestaurant, (state, action : PayloadAction<RankAction>) => {
            const restaurantToDeleteId = action.payload.id;

            const restaurants = state.rankedRestaurants.filter((restaurant) => restaurant.id !== restaurantToDeleteId);
            console.log(restaurants);
            restaurants.forEach((restaurant, i) => {
                restaurant.rank = i + 1;
            })
            state.rankedRestaurants = restaurants;
        })
});

export default restaurantReducer;