import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchCoursesRequest,
  fetchCoursesSuccess,
  fetchCourseDetailRequest,
  fetchCourseDetailSuccess,
  createCourseRequest,
  createCourseSuccess,
  fetchLessonRequest,
  fetchLessonSuccess,
  markLessonCompleteRequest,
  markLessonCompleteSuccess,
  submitQuizRequest,
  submitQuizSuccess,
  fetchMyLearningRequest,
  fetchMyLearningSuccess,
  courseFailure,
} from '../slices/courseSlice';

function* handleFetchCourses(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/courses', { params });
    yield put(fetchCoursesSuccess({ courses: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleFetchCourseDetail(action) {
  try {
    const response = yield call(axiosInstance.get, `/courses/${action.payload}`);
    yield put(fetchCourseDetailSuccess(response.data));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleCreateCourse(action) {
  try {
    const response = yield call(axiosInstance.post, '/courses', action.payload);
    yield put(createCourseSuccess(response.data));
    yield put(fetchCoursesRequest());
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleFetchLesson(action) {
  try {
    const { courseSlug, lessonSlug } = action.payload;
    const response = yield call(axiosInstance.get, `/courses/${courseSlug}/lessons/${lessonSlug}`);
    yield put(fetchLessonSuccess(response.data));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleMarkLessonComplete(action) {
  try {
    const response = yield call(axiosInstance.post, '/courses/progress/lesson', action.payload);
    yield put(markLessonCompleteSuccess(response.data));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleSubmitQuiz(action) {
  try {
    const { quizId, answers } = action.payload;
    const response = yield call(axiosInstance.post, `/courses/quizzes/${quizId}/submit`, { answers });
    yield put(submitQuizSuccess(response.data));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

function* handleFetchMyLearning() {
  try {
    const response = yield call(axiosInstance.get, '/courses/my-learning');
    yield put(fetchMyLearningSuccess(response.data));
  } catch (error) {
    yield put(courseFailure(error.message));
  }
}

export default function* courseSaga() {
  yield takeLatest(fetchCoursesRequest.type, handleFetchCourses);
  yield takeLatest(fetchCourseDetailRequest.type, handleFetchCourseDetail);
  yield takeLatest(createCourseRequest.type, handleCreateCourse);
  yield takeLatest(fetchLessonRequest.type, handleFetchLesson);
  yield takeLatest(markLessonCompleteRequest.type, handleMarkLessonComplete);
  yield takeLatest(submitQuizRequest.type, handleSubmitQuiz);
  yield takeLatest(fetchMyLearningRequest.type, handleFetchMyLearning);
}
