import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courses: [],
  total: 0,
  meta: null,
  currentCourse: null,
  userProgress: null,
  currentLesson: null,
  quizResult: null,
  myLearning: [],
  loading: false,
  error: null,
  successMessage: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    fetchCoursesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCoursesSuccess: (state, action) => {
      state.loading = false;
      state.courses = action.payload.courses;
      state.meta = action.payload.meta || null;
      state.total = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    fetchCourseDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCourseDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentCourse = action.payload.course;
      state.userProgress = action.payload.userProgress;
    },
    createCourseRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    createCourseSuccess: (state, action) => {
      state.loading = false;
      state.courses.push(action.payload);
      state.successMessage = 'Course created and published!';
    },
    fetchLessonRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchLessonSuccess: (state, action) => {
      state.loading = false;
      state.currentLesson = action.payload.lesson;
      state.currentCourse = action.payload.course;
      state.userProgress = action.payload.userProgress;
    },
    markLessonCompleteRequest: (state) => {
      state.loading = true;
    },
    markLessonCompleteSuccess: (state, action) => {
      state.loading = false;
      state.userProgress = action.payload;
    },
    submitQuizRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.quizResult = null;
    },
    submitQuizSuccess: (state, action) => {
      state.loading = false;
      state.quizResult = action.payload;
    },
    fetchMyLearningRequest: (state) => {
      state.loading = true;
    },
    fetchMyLearningSuccess: (state, action) => {
      state.loading = false;
      state.myLearning = action.payload;
    },
    courseFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearQuizResult: (state) => {
      state.quizResult = null;
    },
  },
});

export const {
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
  clearQuizResult,
} = courseSlice.actions;

export default courseSlice.reducer;
