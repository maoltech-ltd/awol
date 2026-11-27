import { combineReducers } from "@reduxjs/toolkit";
import {
    userReducer,
    imageReducer,
    secondUserReducer,
    authorReducer,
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
    secondUser: secondUserReducer,
    author: authorReducer,
    customer: customerReducer,
    contract: contractReducer,
    payment: paymentReducer,
    company: companyReducer,
    product: productReducer,
    default: defaultReducer,
});

export default rootReducer;
