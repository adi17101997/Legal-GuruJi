import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchFeePolicyRequest,
  fetchFeePolicySuccess,
  fetchAllSettingsRequest,
  fetchAllSettingsSuccess,
  updateSettingRequest,
  updateSettingSuccess,
  settingsFailure,
} from '../slices/settingsSlice';

function* handleFetchFeePolicy() {
  try {
    const response = yield call(axiosInstance.get, '/settings/legal-assistance-fee');
    yield put(fetchFeePolicySuccess(response.data));
  } catch (error) {
    yield put(settingsFailure(error.message));
  }
}

function* handleFetchAllSettings() {
  try {
    const response = yield call(axiosInstance.get, '/settings');
    yield put(fetchAllSettingsSuccess(response.data));
  } catch (error) {
    yield put(settingsFailure(error.message));
  }
}

function* handleUpdateSetting(action) {
  try {
    const { key, value } = action.payload;
    const response = yield call(axiosInstance.put, `/settings/${key}`, { value });
    yield put(updateSettingSuccess({ key, value: response.data?.value_json || value }));
  } catch (error) {
    yield put(settingsFailure(error.message));
  }
}

export default function* settingsSaga() {
  yield takeLatest(fetchFeePolicyRequest.type, handleFetchFeePolicy);
  yield takeLatest(fetchAllSettingsRequest.type, handleFetchAllSettings);
  yield takeLatest(updateSettingRequest.type, handleUpdateSetting);
}
