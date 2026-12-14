import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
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
} from '../slices/caseSlice';

function* handleFetchCases(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/cases', { params });
    yield put(fetchCasesSuccess({ cases: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(caseFailure(error.message));
  }
}

function* handleFetchCaseDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/cases/${action.payload}`);
    yield put(fetchCaseDetailSuccess(response.data));
  } catch (error) {
    yield put(caseFailure(error.message));
  }
}

function* handleCreateCase(action) {
  try {
    const response = yield call(axiosInstance.post, '/cases', action.payload);
    yield put(createCaseSuccess(response.data));
  } catch (error) {
    yield put(caseFailure(error.message));
  }
}

function* handleUpdateCaseStatus(action) {
  try {
    const { id, status, next_hearing_date, court_name } = action.payload;
    const response = yield call(axiosInstance.patch, `/cases/${id}/status`, { status, next_hearing_date, court_name });
    yield put(updateCaseStatusSuccess(response.data));
  } catch (error) {
    yield put(caseFailure(error.message));
  }
}

function* handleAddCaseNote(action) {
  try {
    const { id, note_content, is_internal } = action.payload;
    const response = yield call(axiosInstance.post, `/cases/${id}/notes`, { note_content, is_internal });
    yield put(addCaseNoteSuccess(response.data));
  } catch (error) {
    yield put(caseFailure(error.message));
  }
}

export default function* caseSaga() {
  yield takeLatest(fetchCasesRequest.type, handleFetchCases);
  yield takeLatest(fetchCaseDetailRequest.type, handleFetchCaseDetail);
  yield takeLatest(createCaseRequest.type, handleCreateCase);
  yield takeLatest(updateCaseStatusRequest.type, handleUpdateCaseStatus);
  yield takeLatest(addCaseNoteRequest.type, handleAddCaseNote);
}
