import { configureStore } from '@reduxjs/toolkit';
import orchidsReducer from './orchidsSlice';
//import authReducer from './authSlice'; // Tương lai bạn sẽ có cái này

export const store = configureStore({
  reducer: {
    orchids: orchidsReducer,
   // auth: authReducer, // Đăng ký auth slice ở đây
  },
});