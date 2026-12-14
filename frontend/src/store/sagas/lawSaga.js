import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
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
} from '../slices/lawSlice';

function* handleFetchLaws(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/laws', { params });
    yield put(
      fetchLawsSuccess({
        laws: response.data,
        meta: response.meta,
        total: response.meta?.total ?? response.data.length,
      })
    );
  } catch (error) {
    yield put(lawFailure(error.message));
  }
}

function* handleFetchLawDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/laws/${action.payload}`);
    yield put(fetchLawDetailSuccess(response.data));
  } catch (error) {
    yield put(lawFailure(error.message));
  }
}

function* handleFetchSectionDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/sections/${action.payload}`);
    yield put(fetchSectionDetailSuccess(response.data));
  } catch (error) {
    yield put(lawFailure(error.message));
  }
}

function* handleCreateLaw(action) {
  try {
    const response = yield call(axiosInstance.post, '/laws', action.payload);
    yield put(createLawSuccess(response.data));
    yield put(fetchLawsRequest());
  } catch (error) {
    yield put(lawFailure(error.message));
  }
}

function* handleCreateSection(action) {
  try {
    yield call(axiosInstance.post, '/sections', action.payload);
    yield put(createSectionSuccess());
  } catch (error) {
    yield put(lawFailure(error.message));
  }
}

export default function* lawSaga() {
  yield takeLatest(fetchLawsRequest.type, handleFetchLaws);
  yield takeLatest(fetchLawDetailRequest.type, handleFetchLawDetail);
  yield takeLatest(fetchSectionDetailRequest.type, handleFetchSectionDetail);
  yield takeLatest(createLawRequest.type, handleCreateLaw);
  yield takeLatest(createSectionRequest.type, handleCreateSection);
}
