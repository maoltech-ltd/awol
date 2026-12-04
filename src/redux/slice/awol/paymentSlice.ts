import api from "@/src/api";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Customer } from "./customerSlice";
import { ProductModel } from "./productSlice";

export interface Sale {
  id: number;
  customer: Customer;
  product_model: ProductModel;
  balance: number;
  status: string;
}

export interface Payment {
  id: number;
  sale_details: Sale;

  amount_paid: number;
  payment_date: string;

  method: "cash" | "transfer" | "pos";
  reference?: string | null;

  received_by?: string | null;
  notes?: string | null;

  created_at: string;

  // optional serializer extras
  customer_name?: string;
  product_name?: string;
  model_name?: string;
}
interface PaymentState {
  payments: Payment[];
  count: number;
  next: string | null;
  previous: string | null;
  selectedPayment: Payment | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: PaymentState = {
  payments: [],
  selectedPayment: null,
  status: "idle",
  error: null,
  next: null,
  previous: null,
  count: 0,
};

export const fetchPayments = createAsyncThunk(
  "payments/fetchAll",
  async (
    {
      token,
      params,
    }: {
      token: string;
      params?: Record<string, any>;
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.get("v1/awol/payments/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params, // 🔥 THIS sends filters to backend
      });

      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || "Failed to fetch payments"
      );
    }
  }
);
export const fetchSinglePayment = createAsyncThunk(
  "payments/fetchSingle",
  async (
    { token, id }: { token: string; id: number },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.get(`v1/awol/payments/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Failed to fetch payment");
    }
  }
);

export const addPayment = createAsyncThunk(
  "payments/add",
  async (
    { token, data }: { token: string; data: any },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.post("v1/awol/payments/add/", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Payment failed");
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    clearSelectedPayment: (state) => {
      state.selectedPayment = null;
    },
    resetPaymentState: () => initialState,
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchPayments.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.payments = action.payload.results || action.payload; // support both paginated and non-paginated responses
        state.count = action.payload.count || state.payments.length;
        state.next = action.payload.next || null;
        state.previous = action.payload.previous || null;
      })
      .addCase(fetchPayments.rejected, (state, action: any) => {
        state.status = "failed";
        const p = action.payload;
        state.error = typeof p === "string" ? p : p?.detail || action.error?.message || "Failed to fetch payments";
      })

      .addCase(fetchSinglePayment.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSinglePayment.fulfilled, (state, action: PayloadAction<Payment>) => {
        state.status = "succeeded";
        state.selectedPayment = action.payload;
      })
      .addCase(fetchSinglePayment.rejected, (state, action: any) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(addPayment.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addPayment.fulfilled, (state, action: PayloadAction<Payment>) => {
        state.status = "succeeded";
        state.payments.unshift(action.payload); // add to top
      })
      .addCase(addPayment.rejected, (state, action: any) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearSelectedPayment, resetPaymentState } =
  paymentSlice.actions;

export default paymentSlice.reducer;