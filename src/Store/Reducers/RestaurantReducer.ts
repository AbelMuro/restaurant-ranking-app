import { createReducer, createAction, PayloadAction } from "@reduxjs/toolkit";
import {Restaurant, Restaurants, Coordinates} from '~/Common/Types';

type InitialState = {
    selectedRestaurant: Coordinates,
    unRankedRestaurants: Restaurants,
    rankedRestaurants: Restaurants,
    selectedCategory: string
    currentItemBeingHovered: string
}

const initialState : InitialState = {
    selectedRestaurant: {
        latitude: 0,
        longitude: 0
    },
    unRankedRestaurants: [],
    rankedRestaurants: [],
    selectedCategory: 'All',
    currentItemBeingHovered: '',
}

type RestaurantAction = {
    id: string
}

type VisitedAction = {
    id: string,
    visited: number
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

const selectRestaurant = createAction<Coordinates>('SELECT_RESTAURANT');
const updateUnrankedRestaurants = createAction<Restaurant>('UPDATE_UNRANKED_RESTAURANTS');
const updateCategory = createAction<CategoryAction>('UPDATE_CATEGORY');
const rankRestaurant = createAction<RestaurantAction>('RANK_RESTAURANT');
const reArrangeRestaurants = createAction<ReArrangeAction>('REARRANGE_RESTAURANTS');
const deleteRankedRestaurant = createAction<RestaurantAction>('DELETE_RANKED_RESTAURANT');
const updateCurrentItemBeingHovered = createAction<RestaurantAction>('UPDATE_ITEM_BEING_HOVERED');
const updateTimesVisited = createAction<VisitedAction>('UPDATE_TIMES_VISITED');

const restaurantReducer = createReducer(initialState, (builder) => {
    builder
        .addCase(selectRestaurant, (state, action : PayloadAction<Coordinates>) => {
            state.selectedRestaurant.latitude = action.payload.latitude;
            state.selectedRestaurant.longitude = action.payload.longitude;
        })
        .addCase(updateUnrankedRestaurants, (state, action: PayloadAction<Restaurant>) => {
            state.unRankedRestaurants.push(action.payload);
        })
        .addCase(updateCategory, (state, action: PayloadAction<CategoryAction>) => {
            state.selectedCategory = action.payload.category;
        })
        .addCase(rankRestaurant, (state, action: PayloadAction<RestaurantAction>) => {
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
                if(restaurant.id === currentItem.id)
                    restaurant.rank = draggedItem.rank;
                else if(restaurant.id === draggedItem.id)
                    restaurant.rank = currentItem.rank;
            });

            allRestaurants.sort((a, b) => {
                if(a.rank > b.rank)
                    return 1;
                else
                    return -1;
            });

            allRestaurants.forEach((_, i) => {
                allRestaurants[i].rank = i + 1;
            });


        })
        .addCase(deleteRankedRestaurant, (state, action : PayloadAction<RestaurantAction>) => {
            const restaurantToDeleteId = action.payload.id;

            const restaurants = state.rankedRestaurants.filter((restaurant) => restaurant.id !== restaurantToDeleteId);
            restaurants.forEach((restaurant, i) => {
                restaurant.rank = i + 1;
            })
            state.rankedRestaurants = restaurants;
        })
        .addCase(updateCurrentItemBeingHovered, (state, action: PayloadAction<RestaurantAction>) => {
            state.currentItemBeingHovered = action.payload.id;
        })
        .addCase(updateTimesVisited, (state, action: PayloadAction<VisitedAction>) => {
            const id = action.payload.id;
            const visited = action.payload.visited;
            const rankedRestaurants = state.rankedRestaurants;
            rankedRestaurants.forEach((restaurant, i) => {
                if(restaurant.id === id)
                    rankedRestaurants[i].visited = visited;
            })
        })
});

export default restaurantReducer;