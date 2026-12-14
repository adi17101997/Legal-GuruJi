import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchArticlesRequest,
  fetchArticlesSuccess,
  fetchArticleDetailRequest,
  fetchArticleDetailSuccess,
  createArticleRequest,
  createArticleSuccess,
  updateArticleRequest,
  updateArticleSuccess,
  deleteArticleRequest,
  deleteArticleSuccess,
  articleFailure,
} from '../slices/articleSlice';

function* handleFetchArticles(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/articles', { params });
    yield put(
      fetchArticlesSuccess({
        articles: response.data,
        meta: response.meta,
        total: response.meta?.total ?? response.data.length,
      })
    );
  } catch (error) {
    yield put(articleFailure(error.message));
  }
}

function* handleFetchArticleDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/articles/${action.payload}`);
    yield put(fetchArticleDetailSuccess(response.data));
  } catch (error) {
    yield put(articleFailure(error.message));
  }
}

function* handleCreateArticle(action) {
  try {
    const response = yield call(axiosInstance.post, '/articles', action.payload);
    yield put(createArticleSuccess(response.data));
    yield put(fetchArticlesRequest());
  } catch (error) {
    yield put(articleFailure(error.message));
  }
}

function* handleUpdateArticle(action) {
  try {
    const { id, ...data } = action.payload;
    const response = yield call(axiosInstance.put, `/articles/${id}`, data);
    yield put(updateArticleSuccess(response.data));
    yield put(fetchArticlesRequest());
  } catch (error) {
    yield put(articleFailure(error.message));
  }
}

function* handleDeleteArticle(action) {
  try {
    const id = action.payload;
    yield call(axiosInstance.delete, `/articles/${id}`);
    yield put(deleteArticleSuccess(id));
    yield put(fetchArticlesRequest());
  } catch (error) {
    yield put(articleFailure(error.message));
  }
}

export default function* articleSaga() {
  yield takeLatest(fetchArticlesRequest.type, handleFetchArticles);
  yield takeLatest(fetchArticleDetailRequest.type, handleFetchArticleDetail);
  yield takeLatest(createArticleRequest.type, handleCreateArticle);
  yield takeLatest(updateArticleRequest.type, handleUpdateArticle);
  yield takeLatest(deleteArticleRequest.type, handleDeleteArticle);
}
