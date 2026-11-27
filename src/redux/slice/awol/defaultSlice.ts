import api from "@/src/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Shape returned by GET v1/awol/customers/defaulters/ (SaleDetailSerializer).
export interface DefaulterSale {
    id: number;
    customer: number;
    customer_name?: string;
    customer_phone?: string;
    product_model: {
        id: number;
        model_name: string;
        product_name?: string;
        company_name?: string;
    } | null;
    total_price: string;
    down_payment_paid: string;
    balance: string;
    monthly_payment: string;
    next_due_date: string | null;
    sale_date: string;
    status: string;
}

interface DefaultState {
    customers: DefaulterSale[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: DefaultState = {
    customers: [],
    status: "idle",
    error: null,
};

// Active installment sales whose next_due_date has passed.
export const fetchDefaults = createAsyncThunk(
    "defaults/all",
    async ({ token }: { token: string }) => {
        const res = await api.get("v1/awol/customers/defaulters/", {
            headers: { Authorization: `Bearer ${token}` },
        });
        return (res.data.results || res.data) as DefaulterSale[];
    }
);

const defaultSlice = createSlice({
    name: "default",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDefaults.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchDefaults.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.customers = action.payload;
            })
            .addCase(fetchDefaults.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || "Failed to load defaulters";
            });
    },
});

export default defaultSlice.reducer;
