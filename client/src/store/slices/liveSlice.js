import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchLiveSessions = createAsyncThunk(
  'live/fetchSessions',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/live`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const joinLiveSession = createAsyncThunk(
  'live/joinSession',
  async (sessionId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/live/${sessionId}/join`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const liveSlice = createSlice({
  name: 'live',
  initialState: {
    sessions: [],
    currentSession: null,
    token: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentSession: (state) => {
      state.currentSession = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLiveSessions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLiveSessions.fulfilled, (state, action) => {
        state.loading = false;
        state.sessions = action.payload;
      })
      .addCase(fetchLiveSessions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      .addCase(joinLiveSession.fulfilled, (state, action) => {
        state.currentSession = action.payload.session;
        state.token = action.payload.token;
      });
  },
});

export const { clearCurrentSession } = liveSlice.actions;
export default liveSlice.reducer;
