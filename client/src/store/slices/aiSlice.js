import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const sendMessage = createAsyncThunk(
  'ai/sendMessage',
  async ({ message, context }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/ai/chat`,
        { message, context },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      return {
        userMessage: message,
        aiResponse: response.data.response,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Erreur de communication avec l\'IA');
    }
  }
);

export const getChatHistory = createAsyncThunk(
  'ai/getChatHistory',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/ai/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState: {
    messages: [],
    loading: false,
    error: null,
    isOpen: false,
  },
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },
    openChat: (state) => {
      state.isOpen = true;
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.messages.push({
          type: 'user',
          content: action.payload.userMessage,
          timestamp: action.payload.timestamp,
        });
        state.messages.push({
          type: 'ai',
          content: action.payload.aiResponse,
          timestamp: action.payload.timestamp,
        });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      .addCase(getChatHistory.fulfilled, (state, action) => {
        state.messages = action.payload;
      });
  },
});

export const { toggleChat, closeChat, openChat, clearMessages } = aiSlice.actions;
export default aiSlice.reducer;
