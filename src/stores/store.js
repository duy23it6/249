import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import postReducer from "./postSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    posts: postReducer,
  },
});

export default store;
