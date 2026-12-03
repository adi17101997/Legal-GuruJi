import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';

import authReducer from './slices/authSlice';
import founderReducer from './slices/founderSlice';
import advocateReducer from './slices/advocateSlice';
import lawyerReducer from './slices/lawyerSlice';
import legalCategoryReducer from './slices/legalCategorySlice';
import lawReducer from './slices/lawSlice';
import articleReducer from './slices/articleSlice';
import searchReducer from './slices/searchSlice';
import settingsReducer from './slices/settingsSlice';
import legalRequestReducer from './slices/legalRequestSlice';
import caseReducer from './slices/caseSlice';
import appointmentReducer from './slices/appointmentSlice';
import documentReducer from './slices/documentSlice';
import courseReducer from './slices/courseSlice';
import adminReducer from './slices/adminSlice';
import notificationReducer from './slices/notificationSlice';

import rootSaga from './sagas/rootSaga';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    founder: founderReducer,
    advocates: advocateReducer,
    lawyer: advocateReducer,
    legalCategories: legalCategoryReducer,
    legalCategory: legalCategoryReducer,
    laws: lawReducer,
    articles: articleReducer,
    search: searchReducer,
    settings: settingsReducer,
    legalRequests: legalRequestReducer,
    legalRequest: legalRequestReducer,
    cases: caseReducer,
    appointments: appointmentReducer,
    documents: documentReducer,
    courses: courseReducer,
    admin: adminReducer,
    notifications: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false,
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
