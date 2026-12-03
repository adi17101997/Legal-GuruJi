import { createSlice } from '@reduxjs/toolkit';

const getInitialUser = () => {
  try {
    const user = sessionStorage.getItem('lg_user');
    return user ? JSON.parse(user) : null;
  } catch (e) {
    return null;
  }
};

const getInitialProfile = () => {
  try {
    const profile = sessionStorage.getItem('lg_profile');
    return profile ? JSON.parse(profile) : null;
  } catch (e) {
    return null;
  }
};

const initialState = {
  user: getInitialUser(),
  profile: getInitialProfile(),
  token: sessionStorage.getItem('lg_token') || null,
  isAuthenticated: !!(sessionStorage.getItem('lg_token') && getInitialUser()),
  loading: false,
  error: null,
  successMessage: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Actions caught by Redux Saga
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    registerRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMeRequest: (state) => {
      state.loading = true;
    },
    updateProfileRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },

    // Success / Failure reducers
    authSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.profile = action.payload.profile || null;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
      sessionStorage.setItem('lg_token', action.payload.token);
      sessionStorage.setItem('lg_user', JSON.stringify(action.payload.user));
      if (action.payload.profile) {
        sessionStorage.setItem('lg_profile', JSON.stringify(action.payload.profile));
      } else {
        sessionStorage.removeItem('lg_profile');
      }
    },
    updateProfileSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.successMessage = 'Profile updated successfully!';
      sessionStorage.setItem('lg_user', JSON.stringify(action.payload));
    },
    authFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.profile = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      state.successMessage = null;
      sessionStorage.removeItem('lg_token');
      sessionStorage.removeItem('lg_user');
      sessionStorage.removeItem('lg_profile');
      localStorage.removeItem('lg_token');
      localStorage.removeItem('lg_user');
    },
    clearAuthMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    }
  },
});

export const {
  loginRequest,
  registerRequest,
  fetchMeRequest,
  updateProfileRequest,
  authSuccess,
  updateProfileSuccess,
  authFailure,
  logout,
  clearAuthMessages,
} = authSlice.actions;

export default authSlice.reducer;
