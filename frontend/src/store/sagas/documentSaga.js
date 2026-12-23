import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchDocumentsRequest,
  fetchDocumentsSuccess,
  uploadDocumentRequest,
  uploadDocumentSuccess,
  deleteDocumentRequest,
  deleteDocumentSuccess,
  documentFailure,
} from '../slices/documentSlice';

function* handleFetchDocuments() {
  try {
    const response = yield call(axiosInstance.get, '/documents');
    yield put(fetchDocumentsSuccess(response.data || []));
  } catch (error) {
    yield put(documentFailure(error.message));
  }
}

function* handleUploadDocument(action) {
  try {
    const formData = action.payload; // FormData instance
    const response = yield call(axiosInstance.post, '/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    yield put(uploadDocumentSuccess(response.data));
  } catch (error) {
    yield put(documentFailure(error.message));
  }
}

function* handleDeleteDocument(action) {
  try {
    const id = action.payload;
    yield call(axiosInstance.delete, `/documents/${id}`);
    yield put(deleteDocumentSuccess(id));
  } catch (error) {
    yield put(documentFailure(error.message));
  }
}

export default function* documentSaga() {
  yield takeLatest(fetchDocumentsRequest.type, handleFetchDocuments);
  yield takeLatest(uploadDocumentRequest.type, handleUploadDocument);
  yield takeLatest(deleteDocumentRequest.type, handleDeleteDocument);
}
