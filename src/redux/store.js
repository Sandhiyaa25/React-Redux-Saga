import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import hmsReducer from "./reducer";
import rootSaga from "./saga";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: { hms: hmsReducer },
  middleware: (g) => g({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);
export default store;