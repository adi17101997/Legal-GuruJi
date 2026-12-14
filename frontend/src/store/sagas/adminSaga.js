import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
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
} from '../slices/adminSlice';

function* handleFetchDashboardStats() {
  try {
    const response = yield call(axiosInstance.get, '/admin/dashboard');
    yield put(fetchDashboardStatsSuccess(response.data));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleFetchUsers(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/admin/users', { params });
    yield put(fetchUsersSuccess({ users: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleUpdateUserStatus(action) {
  try {
    const { id, status } = action.payload;
    const response = yield call(axiosInstance.patch, `/admin/users/${id}/status`, { status });
    yield put(updateUserStatusSuccess(response.data));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleUpdateUserRole(action) {
  try {
    const { id, role } = action.payload;
    const response = yield call(axiosInstance.patch, `/admin/users/${id}/role`, { role });
    yield put(updateUserRoleSuccess(response.data));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleFetchVerifications(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/admin/verifications', { params });
    yield put(fetchVerificationsSuccess({ verifications: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleReviewVerification(action) {
  try {
    const { id, status, review_remarks } = action.payload;
    const response = yield call(axiosInstance.post, `/admin/verifications/${id}/review`, { status, review_remarks });
    yield put(reviewVerificationSuccess(response.data));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleFetchAuditLogs(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/admin/audit-logs', { params });
    yield put(fetchAuditLogsSuccess({ logs: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleFetchSettings() {
  try {
    const response = yield call(axiosInstance.get, '/admin/settings');
    yield put(fetchSettingsSuccess(response.data));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

function* handleUpdateSetting(action) {
  try {
    const { key, value } = action.payload;
    const response = yield call(axiosInstance.put, `/admin/settings/${key}`, { setting_value: value });
    yield put(updateSettingSuccess({ key, value }));
  } catch (error) {
    yield put(adminFailure(error.message));
  }
}

export default function* adminSaga() {
  yield takeLatest(fetchDashboardStatsRequest.type, handleFetchDashboardStats);
  yield takeLatest(fetchUsersRequest.type, handleFetchUsers);
  yield takeLatest(updateUserStatusRequest.type, handleUpdateUserStatus);
  yield takeLatest(updateUserRoleRequest.type, handleUpdateUserRole);
  yield takeLatest(fetchVerificationsRequest.type, handleFetchVerifications);
  yield takeLatest(reviewVerificationRequest.type, handleReviewVerification);
  yield takeLatest(fetchAuditLogsRequest.type, handleFetchAuditLogs);
  yield takeLatest(fetchSettingsRequest.type, handleFetchSettings);
  yield takeLatest(updateSettingRequest.type, handleUpdateSetting);
}
