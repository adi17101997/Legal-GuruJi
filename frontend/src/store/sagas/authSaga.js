import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  loginRequest,
  registerRequest,
  fetchMeRequest,
  updateProfileRequest,
  authSuccess,
  updateProfileSuccess,
  authFailure,
} from '../slices/authSlice';

function* handleLogin(action) {
  try {
    const response = yield call(axiosInstance.post, '/auth/login', action.payload);
    yield put(authSuccess(response.data));
  } catch (error) {
    yield put(authFailure(error.message));
  }
}

function* handleRegister(action) {
  try {
    const response = yield call(axiosInstance.post, '/auth/register', action.payload);
    yield put(authSuccess(response.data));
  } catch (error) {
    yield put(authFailure(error.message));
  }
}

function* handleFetchMe() {
  try {
    const response = yield call(axiosInstance.get, '/auth/me');
    yield put(updateProfileSuccess(response.data));
  } catch (error) {
    yield put(authFailure(error.message));
  }
}

function* handleUpdateProfile(action) {
  try {
    const response = yield call(axiosInstance.put, '/auth/profile', action.payload);
    yield put(updateProfileSuccess(response.data));
  } catch (error) {
    yield put(authFailure(error.message));
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(registerRequest.type, handleRegister);
  yield takeLatest(fetchMeRequest.type, handleFetchMe);
  yield takeLatest(updateProfileRequest.type, handleUpdateProfile);
}
