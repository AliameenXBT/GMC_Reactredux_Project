import { createStore } from "redux";
import { taskReducer } from "./reducer";

export const store = createStore(taskReducer);

// import { configureStore } from "@reduxjs/toolkit";
// import taskReducer from "./reducer";

// export const store = configureStore({
//   reducer: taskReducer,
// });

