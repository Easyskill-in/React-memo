import { configureStore } from "@reduxjs/toolkit";
import Product from './ProductSlice.jsx'
const Store = configureStore({
    reducer: {
        Product
    }
})

export default Store