
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  mockLogin,
  mockRegister,
  getSavedSession,
  logoutMock,
} from '../services/mockAuth';

export const restoreSession = createAsyncThunk(
  'auth/restore',
  async () => getSavedSession()
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ mobile, password }, { rejectWithValue }) => {
    try {
      return await mockLogin(mobile, password);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (values, { rejectWithValue }) => {
    try {
      const user = await mockRegister(values);
      return { user };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async () => {
    await logoutMock();
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    loading: true,
    submitting: false,
    error: null,
  },
  reducers: {
    clearAuthError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload?.user || null;
        state.token = action.payload?.token || null;
        state.loading = false;
      })
      .addCase(restoreSession.rejected, state => {
        state.loading = false;
      })
      .addCase(loginUser.pending, state => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.submitting = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, state => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, state => {
        state.submitting = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
