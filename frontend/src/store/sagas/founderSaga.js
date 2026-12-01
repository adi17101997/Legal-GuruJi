import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchFounderRequest,
  fetchFounderSuccess,
  updateFounderRequest,
  updateFounderSuccess,
  founderFailure,
} from '../slices/founderSlice';

function* handleFetchFounder() {
  try {
    const response = yield call(axiosInstance.get, '/founder');
    const profile = response?.data || response;
    yield put(fetchFounderSuccess(profile));
  } catch (error) {
    yield put(founderFailure(error.message));
  }
}

function* handleUpdateFounder(action) {
  try {
    const response = yield call(axiosInstance.put, '/founder', action.payload, {
      headers: action.payload instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
    });
    const profile = response?.data || response;
    yield put(updateFounderSuccess(profile));
  } catch (error) {
    yield put(founderFailure(error.message));
  }
}

export default function* founderSaga() {
  yield takeLatest(fetchFounderRequest.type, handleFetchFounder);
  yield takeLatest(updateFounderRequest.type, handleUpdateFounder);
}
