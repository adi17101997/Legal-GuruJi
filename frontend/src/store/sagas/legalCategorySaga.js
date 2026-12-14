import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoryDetailRequest,
  fetchCategoryDetailSuccess,
  createCategoryRequest,
  createCategorySuccess,
  updateCategoryRequest,
  updateCategorySuccess,
  categoryFailure,
} from '../slices/legalCategorySlice';

function* handleFetchCategories(action) {
  try {
    const params = action?.payload || {};
    const response = yield call(axiosInstance.get, '/legal-categories', { params });
    yield put(fetchCategoriesSuccess({ categories: response.data, meta: response.meta }));
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

function* handleFetchCategoryDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/legal-categories/${action.payload}`);
    yield put(fetchCategoryDetailSuccess(response.data));
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

function* handleCreateCategory(action) {
  try {
    const response = yield call(axiosInstance.post, '/legal-categories', action.payload);
    yield put(createCategorySuccess(response.data));
    yield put(fetchCategoriesRequest());
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

function* handleUpdateCategory(action) {
  try {
    const { id, ...data } = action.payload;
    const response = yield call(axiosInstance.put, `/legal-categories/${id}`, data);
    yield put(updateCategorySuccess(response.data));
    yield put(fetchCategoriesRequest());
  } catch (error) {
    yield put(categoryFailure(error.message));
  }
}

export default function* legalCategorySaga() {
  yield takeLatest(fetchCategoriesRequest.type, handleFetchCategories);
  yield takeLatest(fetchCategoryDetailRequest.type, handleFetchCategoryDetail);
  yield takeLatest(createCategoryRequest.type, handleCreateCategory);
  yield takeLatest(updateCategoryRequest.type, handleUpdateCategory);
}
