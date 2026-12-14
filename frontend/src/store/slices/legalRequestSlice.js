import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  requests: [],
  total: 0,
  meta: null,
  currentRequest: null,
  createdRequest: null,
  loading: false,
  error: null,
  successMessage: null,
};

const legalRequestSlice = createSlice({
  name: 'legalRequest',
  initialState,
  reducers: {
    fetchRequestsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchRequestsSuccess: (state, action) => {
      state.loading = false;
      state.requests = action.payload.requests || action.payload;
      state.meta = action.payload.meta || null;
      state.total = action.payload.meta?.total ?? action.payload.total ?? (Array.isArray(action.payload) ? action.payload.length : 0);
    },
    fetchRequestDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchRequestDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentRequest = action.payload;
    },
    createLegalRequestAction: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
      state.createdRequest = null;
    },
    createLegalRequestSuccess: (state, action) => {
      state.loading = false;
      state.createdRequest = action.payload;
      state.currentRequest = action.payload;
      state.successMessage = 'Your legal assistance request has been submitted.';
    },
    updateRequestStatusRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateRequestStatusSuccess: (state, action) => {
      state.loading = false;
      state.currentRequest = action.payload;
      state.successMessage = 'Status updated successfully!';
    },
    assignLawyerRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    assignLawyerSuccess: (state, action) => {
      state.loading = false;
      state.currentRequest = action.payload;
      state.successMessage = 'Advocate assigned successfully!';
    },
    legalRequestFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearRequestState: (state) => {
      state.createdRequest = null;
      state.currentRequest = null;
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchRequestsRequest,
  fetchRequestsSuccess,
  fetchRequestDetailRequest,
  fetchRequestDetailSuccess,
  createLegalRequestAction,
  createLegalRequestSuccess,
  updateRequestStatusRequest,
  updateRequestStatusSuccess,
  assignLawyerRequest,
  assignLawyerSuccess,
  legalRequestFailure,
  clearRequestState,
} = legalRequestSlice.actions;

export const createLegalRequest = createLegalRequestAction;
export const clearRequestStatus = clearRequestState;

export default legalRequestSlice.reducer;
