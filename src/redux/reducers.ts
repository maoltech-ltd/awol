import { combineReducers } from "@reduxjs/toolkit";
import {
    userReducer,
    imageReducer,
    customerReducer,
    contractReducer,
    paymentReducer,
    companyReducer,
    productReducer,
    defaultReducer,
} from "./slice";

const rootReducer = combineReducers({
    user: userReducer,
    image: imageReducer,
    customer: customerReducer,
    contract: contractReducer,
    payment: paymentReducer,
    company: companyReducer,
    product: productReducer,
    default: defaultReducer,
});

export default rootReducer;
