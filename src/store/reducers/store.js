import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "./ProductReducers";
import { errorReducer } from "./errorReducers";
import { categoryReducer } from "./CategoryReducers";

export const store = configureStore({
    reducer:{ 
        products: productReducer,
        errors: errorReducer,
        categories: categoryReducer,
    },
    preloadedState:{},
});

export default store;


/*
Normally in React, you pass data from parent to child using props. 
Redux creates one global object called the Store so any component 
anywhere in your app can read the data directly.

reducer: { products: productReducer } tells Redux: 
"Create a section inside our global store called products, 
and let productReducer manage everything inside that section."


preloadedState: {} just means "Start with an empty extra state." 
(This is actually optional in Redux Toolkit).
*/