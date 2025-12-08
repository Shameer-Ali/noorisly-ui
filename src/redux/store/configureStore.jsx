import { configureStore } from "@reduxjs/toolkit";
import reducer from "../slices.jsx/CartItemsSlice";


export const store = configureStore({ reducer })