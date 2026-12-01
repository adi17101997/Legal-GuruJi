import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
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
} from '../slices/lawyerSlice';

function* handleFetchLawyers(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/lawyers', { params });
    yield put(fetchLawyersSuccess({ lawyers: response.data, total: response.meta?.total || response.data.length }));
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

function* handleFetchLawyerDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/lawyers/${action.payload}`);
    yield put(fetchLawyerDetailSuccess(response.data));
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

function* handleFetchMyLawyerProfile() {
  try {
    const response = yield call(axiosInstance.get, '/lawyers/profile/me');
    yield put(fetchMyLawyerProfileSuccess(response.data));
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

function* handleUpdateLawyerProfile(action) {
  try {
    const response = yield call(axiosInstance.put, '/lawyers/profile/me', action.payload);
    yield put(updateLawyerProfileSuccess(response.data));
    yield put(fetchMyLawyerProfileRequest());
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

function* handleUpdateAvailability(action) {
  try {
    yield call(axiosInstance.post, '/lawyers/availability', action.payload);
    yield put(updateAvailabilitySuccess());
    yield put(fetchMyLawyerProfileRequest());
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

function* handleSubmitVerification(action) {
  try {
    yield call(axiosInstance.post, '/lawyers/verification', action.payload);
    yield put(submitVerificationSuccess());
    yield put(fetchMyLawyerProfileRequest());
  } catch (error) {
    yield put(lawyerFailure(error.message));
  }
}

export default function* lawyerSaga() {
  yield takeLatest(fetchLawyersRequest.type, handleFetchLawyers);
  yield takeLatest(fetchLawyerDetailRequest.type, handleFetchLawyerDetail);
  yield takeLatest(fetchMyLawyerProfileRequest.type, handleFetchMyLawyerProfile);
  yield takeLatest(updateLawyerProfileRequest.type, handleUpdateLawyerProfile);
  yield takeLatest(updateAvailabilityRequest.type, handleUpdateAvailability);
  yield takeLatest(submitVerificationRequest.type, handleSubmitVerification);
}
