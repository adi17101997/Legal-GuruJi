import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import legalCategoryReducer from './slices/legalCategorySlice';
import lawyerReducer from './slices/lawyerSlice';
import legalRequestReducer from './slices/legalRequestSlice';
import caseReducer from './slices/caseSlice';
import appointmentReducer from './slices/appointmentSlice';
import documentReducer from './slices/documentSlice';
import courseReducer from './slices/courseSlice';
import articleReducer from './slices/articleSlice';
import notificationReducer from './slices/notificationSlice';
import adminReducer from './slices/adminSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  legalCategory: legalCategoryReducer,
  lawyer: lawyerReducer,
  legalRequest: legalRequestReducer,
  cases: caseReducer,
  appointments: appointmentReducer,
  documents: documentReducer,
  courses: courseReducer,
  articles: articleReducer,
  notifications: notificationReducer,
  admin: adminReducer,
});

export default rootReducer;
