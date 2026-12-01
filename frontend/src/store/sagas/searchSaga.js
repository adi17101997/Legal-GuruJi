import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  globalSearchRequest,
  globalSearchSuccess,
  globalSearchFailure,
} from '../slices/searchSlice';

function* handleGlobalSearch(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/legal-search', { params });
    yield put(globalSearchSuccess(response.data));
  } catch (error) {
    yield put(globalSearchFailure(error.message));
  }
}

export default function* searchSaga() {
  yield takeLatest(globalSearchRequest.type, handleGlobalSearch);
}
