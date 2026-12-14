import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: null,
  users: [],
  totalUsers: 0,
  usersMeta: null,
  verifications: [],
  totalVerifications: 0,
  verificationsMeta: null,
  auditLogs: [],
  totalLogs: 0,
  logsMeta: null,
  settings: {},
  loading: false,
  error: null,
  successMessage: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    fetchDashboardStatsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDashboardStatsSuccess: (state, action) => {
      state.loading = false;
      state.stats = action.payload;
    },
    fetchUsersRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchUsersSuccess: (state, action) => {
      state.loading = false;
      state.users = action.payload.users;
      state.usersMeta = action.payload.meta || null;
      state.totalUsers = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    updateUserStatusRequest: (state) => {
      state.loading = true;
    },
    updateUserStatusSuccess: (state, action) => {
      state.loading = false;
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.successMessage = 'User status updated successfully!';
    },
    updateUserRoleRequest: (state) => {
      state.loading = true;
    },
    updateUserRoleSuccess: (state, action) => {
      state.loading = false;
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.successMessage = 'User role updated successfully!';
    },
    fetchVerificationsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchVerificationsSuccess: (state, action) => {
      state.loading = false;
      state.verifications = action.payload.verifications;
      state.verificationsMeta = action.payload.meta || null;
      state.totalVerifications = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    reviewVerificationRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    reviewVerificationSuccess: (state, action) => {
      state.loading = false;
      const index = state.verifications.findIndex((v) => v.id === action.payload.id);
      if (index !== -1) {
        state.verifications[index] = action.payload;
      }
      state.successMessage = 'Verification application reviewed!';
    },
    fetchAuditLogsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAuditLogsSuccess: (state, action) => {
      state.loading = false;
      state.auditLogs = action.payload.logs;
      state.logsMeta = action.payload.meta || null;
      state.totalLogs = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    fetchSettingsRequest: (state) => {
      state.loading = true;
    },
    fetchSettingsSuccess: (state, action) => {
      state.loading = false;
      state.settings = action.payload;
    },
    updateSettingRequest: (state) => {
      state.loading = true;
      state.successMessage = null;
    },
    updateSettingSuccess: (state, action) => {
      state.loading = false;
      state.settings = { ...state.settings, [action.payload.key]: action.payload.value };
      state.successMessage = 'Platform configuration saved successfully!';
    },
    adminFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAdminMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchDashboardStatsRequest,
  fetchDashboardStatsSuccess,
  fetchUsersRequest,
  fetchUsersSuccess,
  updateUserStatusRequest,
  updateUserStatusSuccess,
  updateUserRoleRequest,
  updateUserRoleSuccess,
  fetchVerificationsRequest,
  fetchVerificationsSuccess,
  reviewVerificationRequest,
  reviewVerificationSuccess,
  fetchAuditLogsRequest,
  fetchAuditLogsSuccess,
  fetchSettingsRequest,
  fetchSettingsSuccess,
  updateSettingRequest,
  updateSettingSuccess,
  adminFailure,
  clearAdminMessages,
} = adminSlice.actions;

export default adminSlice.reducer;
