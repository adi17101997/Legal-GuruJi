import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  feePolicy: null,
  allSettings: {},
  loading: false,
  error: null,
  updateSuccess: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    fetchFeePolicyRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchFeePolicySuccess: (state, action) => {
      state.loading = false;
      state.feePolicy = action.payload;
    },
    fetchAllSettingsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAllSettingsSuccess: (state, action) => {
      state.loading = false;
      state.allSettings = action.payload;
    },
    updateSettingRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.updateSuccess = false;
    },
    updateSettingSuccess: (state, action) => {
      state.loading = false;
      state.allSettings[action.payload.key] = action.payload.value;
      state.updateSuccess = true;
    },
    settingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSettingsStatus: (state) => {
      state.updateSuccess = false;
      state.error = null;
    },
  },
});

export const {
  fetchFeePolicyRequest,
  fetchFeePolicySuccess,
  fetchAllSettingsRequest,
  fetchAllSettingsSuccess,
  updateSettingRequest,
  updateSettingSuccess,
  settingsFailure,
  clearSettingsStatus,
} = settingsSlice.actions;

export default settingsSlice.reducer;
