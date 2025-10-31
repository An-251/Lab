import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// URL API
const API_URL = 'https://69030da4d0f10a340b2263ab.mockapi.io/orchids';

export const fetchOrchids = createAsyncThunk('orchids/fetchOrchids', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addNewOrchid = createAsyncThunk('orchids/addNewOrchid', async (newOrchid) => {
  const response = await axios.post(API_URL, newOrchid);
  return response.data;
});

export const updateOrchid = createAsyncThunk('orchids/updateOrchid', async (updatedOrchid) => {
  const { id, ...data } = updatedOrchid;
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
});

export const deleteOrchid = createAsyncThunk('orchids/deleteOrchid', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id; // Trả về id để xử lý trong state
});