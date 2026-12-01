import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoryDetailRequest,
  fetchCategoryDetailSuccess,
  categoryFailure,
} from '../slices/legalCategorySlice';

function* handleFetchCategories() {
  try {
    const response = yield call(axiosInstance.get, '/categories');
    yield put(fetchCategoriesSuccess(response.data));
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

function* handleFetchCategoryDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/categories/${action.payload}`);
    yield put(fetchCategoryDetailSuccess(response.data));
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

export default function* categorySaga() {
  yield takeLatest(fetchCategoriesRequest.type, handleFetchCategories);
  yield takeLatest(fetchCategoryDetailRequest.type, handleFetchCategoryDetail);
}
