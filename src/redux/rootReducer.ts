// src/app/rootReducer.ts

import { combineReducers } from "@reduxjs/toolkit";
import counterReducer from "./slice/templateSlice";

// combineReducers를 사용해 여러 리듀서를 하나로 합침
const rootReducer = combineReducers({
  counter: counterReducer, // 'counter'라는 키로 counterReducer를 합칩니다.
  // 다른 슬라이스가 있다면 여기에 추가
  // user: userReducer,
});

export default rootReducer;
