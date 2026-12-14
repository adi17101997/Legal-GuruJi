import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  advocates: [],
  total: 0,
  meta: null,
  currentAdvocate: null,
  myChamberProfile: null,
  loading: false,
  error: null,
  registerSuccess: false,
  updateSuccess: false,
};

const advocateSlice = createSlice({
  name: 'advocates',
  initialState,
  reducers: {
    fetchAdvocatesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAdvocatesSuccess: (state, action) => {
      state.loading = false;
      const payload = action.payload;
      let list = [];
      if (Array.isArray(payload)) {
        list = payload;
      } else if (payload && Array.isArray(payload.data)) {
        list = payload.data;
      } else if (payload && Array.isArray(payload.advocates)) {
        list = payload.advocates;
      } else if (payload && Array.isArray(payload.message)) {
        list = payload.message;
      }
      state.advocates = list;
      state.meta = payload?.meta || null;
      state.total = payload?.meta?.total ?? payload?.total ?? list.length;
    },
    fetchAdvocateDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAdvocateDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentAdvocate = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    registerAdvocateRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.registerSuccess = false;
    },
    registerAdvocateSuccess: (state) => {
      state.loading = false;
      state.registerSuccess = true;
    },
    fetchMyChamberProfileRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMyChamberProfileSuccess: (state, action) => {
      state.loading = false;
      state.myChamberProfile = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    updateMyChamberProfileRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.updateSuccess = false;
    },
    updateMyChamberProfileSuccess: (state, action) => {
      state.loading = false;
      state.myChamberProfile = action.payload?.data !== undefined ? action.payload.data : action.payload;
      state.updateSuccess = true;
    },
    submitAdvocateVerificationRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    submitAdvocateVerificationSuccess: (state) => {
      state.loading = false;
      state.updateSuccess = true;
    },
    updateAdvocateAvailabilityRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateAdvocateAvailabilitySuccess: (state) => {
      state.loading = false;
      state.updateSuccess = true;
    },
    advocateFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAdvocateState: (state) => {
      state.error = null;
      state.registerSuccess = false;
      state.updateSuccess = false;
    },
  },
});

export const {
  fetchAdvocatesRequest,
  fetchAdvocatesSuccess,
  fetchAdvocateDetailRequest,
  fetchAdvocateDetailSuccess,
  registerAdvocateRequest,
  registerAdvocateSuccess,
  fetchMyChamberProfileRequest,
  fetchMyChamberProfileSuccess,
  updateMyChamberProfileRequest,
  updateMyChamberProfileSuccess,
  submitAdvocateVerificationRequest,
  submitAdvocateVerificationSuccess,
  updateAdvocateAvailabilityRequest,
  updateAdvocateAvailabilitySuccess,
  advocateFailure,
  clearAdvocateState,
} = advocateSlice.actions;

export default advocateSlice.reducer;
