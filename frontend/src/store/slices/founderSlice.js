import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  founder: null,
  loading: false,
  error: null,
  updateSuccess: false,
};

const founderSlice = createSlice({
  name: 'founder',
  initialState,
  reducers: {
    fetchFounderRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchFounderSuccess: (state, action) => {
      state.loading = false;
      state.founder = action.payload;
    },
    updateFounderRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.updateSuccess = false;
    },
    updateFounderSuccess: (state, action) => {
      state.loading = false;
      state.founder = action.payload;
      state.updateSuccess = true;
    },
    founderFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearFounderStatus: (state) => {
      state.updateSuccess = false;
      state.error = null;
    },
  },
});

export const {
  fetchFounderRequest,
  fetchFounderSuccess,
  updateFounderRequest,
  updateFounderSuccess,
  founderFailure,
  clearFounderStatus,
} = founderSlice.actions;

export default founderSlice.reducer;
