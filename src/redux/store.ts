// src/app/store.ts

import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";

// 스토어 생성
export const store = configureStore({
  reducer: rootReducer,
});

// RootState와 AppDispatch 타입 정의 (타입스크립트에서 필수)
// dispatch 함수의 타입 정의
export type AppDispatch = typeof store.dispatch;
// 상태의 타입 정의
export type RootState = ReturnType<typeof store.getState>;
