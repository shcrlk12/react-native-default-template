// src/features/counter/counterSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// 1. 상태(State) 타입 정의
interface CounterState {
  value: number;
}

// 2. 초기 상태(Initial State)
const initialState: CounterState = {
  value: 0,
};

// 3. createSlice를 사용하여 슬라이스 생성
const counterSlice = createSlice({
  name: "counter", // 슬라이스의 이름
  initialState,
  reducers: {
    // increment 액션: 상태를 1 증가
    increment: (state) => {
      state.value += 1;
    },
    // decrement 액션: 상태를 1 감소
    decrement: (state) => {
      state.value -= 1;
    },
    // incrementByAmount 액션: PayloadAction을 사용해 인자를 받음
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// 4. 액션과 리듀서 내보내기
export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer; // 리듀서를 기본 내보내기로 설정
