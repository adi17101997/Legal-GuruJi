import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchRequestsRequest,
  fetchRequestsSuccess,
  fetchRequestDetailRequest,
  fetchRequestDetailSuccess,
  createLegalRequestAction,
  createLegalRequestSuccess,
  updateRequestStatusRequest,
  updateRequestStatusSuccess,
  assignLawyerRequest,
  assignLawyerSuccess,
  legalRequestFailure,
} from '../slices/legalRequestSlice';

function* handleFetchRequests(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/legal-requests', { params });
    yield put(fetchRequestsSuccess({ requests: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(legalRequestFailure(error.message));
  }
}

function* handleFetchRequestDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/legal-requests/${action.payload}`);
    yield put(fetchRequestDetailSuccess(response.data));
  } catch (error) {
    yield put(legalRequestFailure(error.message));
  }
}

function* handleCreateLegalRequest(action) {
  try {
    const response = yield call(axiosInstance.post, '/legal-requests', action.payload);
    yield put(createLegalRequestSuccess(response.data));
  } catch (error) {
    yield put(legalRequestFailure(error.message));
  }
}

function* handleUpdateRequestStatus(action) {
  try {
    const { id, status, review_notes } = action.payload;
    const response = yield call(axiosInstance.patch, `/legal-requests/${id}/status`, { status, review_notes });
    yield put(updateRequestStatusSuccess(response.data));
  } catch (error) {
    yield put(legalRequestFailure(error.message));
  }
}

function* handleAssignLawyer(action) {
  try {
    const { id, lawyer_id, review_notes } = action.payload;
    const response = yield call(axiosInstance.post, `/legal-requests/${id}/assign`, { lawyer_id, review_notes });
    yield put(assignLawyerSuccess(response.data));
  } catch (error) {
    yield put(legalRequestFailure(error.message));
  }
}

export default function* legalRequestSaga() {
  yield takeLatest(fetchRequestsRequest.type, handleFetchRequests);
  yield takeLatest(fetchRequestDetailRequest.type, handleFetchRequestDetail);
  yield takeLatest(createLegalRequestAction.type, handleCreateLegalRequest);
  yield takeLatest(updateRequestStatusRequest.type, handleUpdateRequestStatus);
  yield takeLatest(assignLawyerRequest.type, handleAssignLawyer);
}
