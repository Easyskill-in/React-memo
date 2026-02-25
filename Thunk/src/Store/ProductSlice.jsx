import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

const initialState = {
    products: [],
    isLoading: false,
    error: null
}

const fethchProducts = createAsyncThunk(
    "product/fetchProducts",
    async () => {
        try {
            const response = await axios.get("https://fakestoreapi.com/products")
            return response.data
        } catch (error) {
            return error.message
        }
    })

const ProductSlice = createSlice({
    name: "product",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(fethchProducts.pending, (state, action) => {
            state.isLoading = true
        }).addCase(fethchProducts.fulfilled, (state, action) => {
            state.products = action.payload

            state.isLoading = false
        }).addCase(fethchProducts.rejected, (state, action) => {
            state.error = action.payload
        })
    },

})

export { fethchProducts }
export default ProductSlice.reducer