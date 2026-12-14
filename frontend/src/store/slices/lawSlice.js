import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  laws: [],
  total: 0,
  meta: null,
  currentLaw: null,
  currentSection: null,
  loading: false,
  error: null,
  mutationSuccess: false,
};

const lawSlice = createSlice({
  name: 'laws',
  initialState,
  reducers: {
    fetchLawsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLawsSuccess: (state, action) => {
      state.loading = false;
      const payload = action.payload;
      let list = [];
      if (Array.isArray(payload)) {
        list = payload;
      } else if (payload && Array.isArray(payload.data)) {
        list = payload.data;
      } else if (payload && Array.isArray(payload.laws)) {
        list = payload.laws;
      } else if (payload && Array.isArray(payload.message)) {
        list = payload.message;
      }
      state.laws = list;
      state.meta = payload?.meta || null;
      state.total = payload?.meta?.total ?? payload?.total ?? list.length;
    },
    fetchLawDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLawDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentLaw = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    fetchSectionDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSectionDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentSection = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    createLawRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.mutationSuccess = false;
    },
    createLawSuccess: (state, action) => {
      state.loading = false;
      const item = action.payload?.data !== undefined ? action.payload.data : action.payload;
      state.laws.unshift(item);
      state.mutationSuccess = true;
    },
    createSectionRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.mutationSuccess = false;
    },
    createSectionSuccess: (state) => {
      state.loading = false;
      state.mutationSuccess = true;
    },
    lawFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearLawStatus: (state) => {
      state.mutationSuccess = false;
      state.error = null;
    },
  },
});

export const {
  fetchLawsRequest,
  fetchLawsSuccess,
  fetchLawDetailRequest,
  fetchLawDetailSuccess,
  fetchSectionDetailRequest,
  fetchSectionDetailSuccess,
  createLawRequest,
  createLawSuccess,
  createSectionRequest,
  createSectionSuccess,
  lawFailure,
  clearLawStatus,
} = lawSlice.actions;

export default lawSlice.reducer;
