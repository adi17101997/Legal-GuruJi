import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cases: [],
  total: 0,
  currentCase: null,
  loading: false,
  error: null,
  successMessage: null,
};

const caseSlice = createSlice({
  name: 'cases',
  initialState,
  reducers: {
    fetchCasesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCasesSuccess: (state, action) => {
      state.loading = false;
      state.cases = action.payload.cases;
      state.total = action.payload.total;
    },
    fetchCaseDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCaseDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentCase = action.payload;
    },
    createCaseRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    createCaseSuccess: (state, action) => {
      state.loading = false;
      state.cases.unshift(action.payload);
      state.successMessage = 'Case created successfully!';
    },
    updateCaseStatusRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateCaseStatusSuccess: (state, action) => {
      state.loading = false;
      state.currentCase = action.payload;
      state.successMessage = 'Case status updated!';
    },
    addCaseNoteRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    addCaseNoteSuccess: (state, action) => {
      state.loading = false;
      if (state.currentCase) {
        if (!state.currentCase.notes) state.currentCase.notes = [];
        state.currentCase.notes.unshift(action.payload);
      }
    },
    caseFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearCaseMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchCasesRequest,
  fetchCasesSuccess,
  fetchCaseDetailRequest,
  fetchCaseDetailSuccess,
  createCaseRequest,
  createCaseSuccess,
  updateCaseStatusRequest,
  updateCaseStatusSuccess,
  addCaseNoteRequest,
  addCaseNoteSuccess,
  caseFailure,
  clearCaseMessages,
} = caseSlice.actions;

export default caseSlice.reducer;
