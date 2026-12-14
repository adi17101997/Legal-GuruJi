import { takeLatest, put, call } from 'redux-saga/effects';
import axiosInstance from '../../services/axiosInstance';
import {
  fetchAppointmentsRequest,
  fetchAppointmentsSuccess,
  bookAppointmentRequest,
  bookAppointmentSuccess,
  updateAppointmentStatusRequest,
  updateAppointmentStatusSuccess,
  appointmentFailure,
} from '../slices/appointmentSlice';

function* handleFetchAppointments(action) {
  try {
    const params = action.payload || {};
    const response = yield call(axiosInstance.get, '/appointments', { params });
    yield put(fetchAppointmentsSuccess({ appointments: response.data, meta: response.meta, total: response.meta?.total ?? response.data.length }));
  } catch (error) {
    yield put(appointmentFailure(error.message));
  }
}

function* handleBookAppointment(action) {
  try {
    const response = yield call(axiosInstance.post, '/appointments', action.payload);
    yield put(bookAppointmentSuccess(response.data));
  } catch (error) {
    yield put(appointmentFailure(error.message));
  }
}

function* handleUpdateAppointmentStatus(action) {
  try {
    const { id, status, cancellation_reason, meeting_link } = action.payload;
    const response = yield call(axiosInstance.patch, `/appointments/${id}/status`, { status, cancellation_reason, meeting_link });
    yield put(updateAppointmentStatusSuccess(response.data));
  } catch (error) {
    yield put(appointmentFailure(error.message));
  }
}

export default function* appointmentSaga() {
  yield takeLatest(fetchAppointmentsRequest.type, handleFetchAppointments);
  yield takeLatest(bookAppointmentRequest.type, handleBookAppointment);
  yield takeLatest(updateAppointmentStatusRequest.type, handleUpdateAppointmentStatus);
}
