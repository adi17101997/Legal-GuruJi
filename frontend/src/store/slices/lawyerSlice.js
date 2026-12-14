import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  lawyers: [],
  total: 0,
  meta: null,
  selectedLawyer: null,
  myProfile: null,
  loading: false,
  error: null,
  successMessage: null,
};

const lawyerSlice = createSlice({
  name: 'lawyer',
  initialState,
  reducers: {
    fetchLawyersRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLawyersSuccess: (state, action) => {
      state.loading = false;
      state.lawyers = action.payload.lawyers;
      state.meta = action.payload.meta || null;
      state.total = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    fetchLawyerDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLawyerDetailSuccess: (state, action) => {
      state.loading = false;
      state.selectedLawyer = action.payload;
    },
    fetchMyLawyerProfileRequest: (state) => {
      state.loading = true;
    },
    fetchMyLawyerProfileSuccess: (state, action) => {
      state.loading = false;
      state.myProfile = action.payload;
    },
    updateLawyerProfileRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateLawyerProfileSuccess: (state, action) => {
      state.loading = false;
      state.myProfile = action.payload;
      state.successMessage = 'Chamber profile updated successfully!';
    },
    updateAvailabilityRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateAvailabilitySuccess: (state) => {
      state.loading = false;
      state.successMessage = 'Availability updated successfully!';
    },
    submitVerificationRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    submitVerificationSuccess: (state) => {
      state.loading = false;
      state.successMessage = 'Verification details submitted for review!';
    },
    lawyerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearLawyerMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchLawyersRequest,
  fetchLawyersSuccess,
  fetchLawyerDetailRequest,
  fetchLawyerDetailSuccess,
  fetchMyLawyerProfileRequest,
  fetchMyLawyerProfileSuccess,
  updateLawyerProfileRequest,
  updateLawyerProfileSuccess,
  updateAvailabilityRequest,
  updateAvailabilitySuccess,
  submitVerificationRequest,
  submitVerificationSuccess,
  lawyerFailure,
  clearLawyerMessages,
} = lawyerSlice.actions;

export default lawyerSlice.reducer;
