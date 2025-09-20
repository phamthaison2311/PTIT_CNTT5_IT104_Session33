import { Products } from './product';
import { combineReducers } from "redux";

const rootReducer = combineReducers({
    product: Products
});

export default rootReducer;