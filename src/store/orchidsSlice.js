import { createSlice } from '@reduxjs/toolkit';
// Import các thunk từ file riêng
import { 
  fetchOrchids, 
  addNewOrchid, 
  updateOrchid, 
  deleteOrchid 
} from './orchidThunks';

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const orchidsSlice = createSlice({
  name: 'orchids',
  initialState,
  reducers: {
    // Reducers đồng bộ
  },
  extraReducers: (builder) => {
    builder
      // Fetch (GET)
      .addCase(fetchOrchids.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOrchids.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchOrchids.failed, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add (POST)
      .addCase(addNewOrchid.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // Update (PUT)
      .addCase(updateOrchid.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete (DELETE)
      .addCase(deleteOrchid.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default orchidsSlice.reducer;