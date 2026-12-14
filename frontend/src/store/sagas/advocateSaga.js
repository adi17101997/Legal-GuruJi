import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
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
} from '../slices/advocateSlice';
import { authSuccess } from '../slices/authSlice';

function* handleFetchAdvocates(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/advocates', { params });
    yield put(
      fetchAdvocatesSuccess({
        advocates: response.data,
        meta: response.meta,
        total: response.meta?.total ?? response.data.length,
      })
    );
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleFetchAdvocateDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/advocates/${action.payload}`);
    yield put(fetchAdvocateDetailSuccess(response.data));
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleRegisterAdvocate(action) {
  try {
    const response = yield call(axiosInstance.post, '/advocates/register', action.payload, {
      headers: action.payload instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
    });
    if (response?.data?.token && response?.data?.user) {
      yield put(authSuccess({ user: response.data.user, token: response.data.token }));
    }
    yield put(registerAdvocateSuccess());
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleFetchMyChamberProfile() {
  try {
    const response = yield call(axiosInstance.get, '/advocates/profile/me');
    yield put(fetchMyChamberProfileSuccess(response.data));
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleUpdateMyChamberProfile(action) {
  try {
    const response = yield call(axiosInstance.put, '/advocates/profile/me', action.payload);
    yield put(updateMyChamberProfileSuccess(response.data));
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleSubmitAdvocateVerification(action) {
  try {
    yield call(axiosInstance.post, '/advocates/verification', action.payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    yield put(submitAdvocateVerificationSuccess());
    yield put(fetchMyChamberProfileRequest());
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

function* handleUpdateAdvocateAvailability(action) {
  try {
    yield call(axiosInstance.post, '/advocates/availability', action.payload);
    yield put(updateAdvocateAvailabilitySuccess());
    yield put(fetchMyChamberProfileRequest());
  } catch (error) {
    yield put(advocateFailure(error.message));
  }
}

export default function* advocateSaga() {
  yield takeLatest(fetchAdvocatesRequest.type, handleFetchAdvocates);
  yield takeLatest(fetchAdvocateDetailRequest.type, handleFetchAdvocateDetail);
  yield takeLatest(registerAdvocateRequest.type, handleRegisterAdvocate);
  yield takeLatest(fetchMyChamberProfileRequest.type, handleFetchMyChamberProfile);
  yield takeLatest(updateMyChamberProfileRequest.type, handleUpdateMyChamberProfile);
  yield takeLatest(submitAdvocateVerificationRequest.type, handleSubmitAdvocateVerification);
  yield takeLatest(updateAdvocateAvailabilityRequest.type, handleUpdateAdvocateAvailability);
}
