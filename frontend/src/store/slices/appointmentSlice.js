import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  appointments: [],
  total: 0,
  meta: null,
  currentAppointment: null,
  loading: false,
  error: null,
  successMessage: null,
};

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    fetchAppointmentsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAppointmentsSuccess: (state, action) => {
      state.loading = false;
      state.appointments = action.payload.appointments;
      state.meta = action.payload.meta || null;
      state.total = action.payload.meta?.total ?? action.payload.total ?? 0;
    },
    bookAppointmentRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    bookAppointmentSuccess: (state, action) => {
      state.loading = false;
      state.appointments.unshift(action.payload);
      state.successMessage = 'Appointment confirmed successfully!';
    },
    updateAppointmentStatusRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateAppointmentStatusSuccess: (state, action) => {
      state.loading = false;
      const index = state.appointments.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.appointments[index] = action.payload;
      }
      state.successMessage = 'Appointment status updated!';
    },
    appointmentFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAppointmentMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchAppointmentsRequest,
  fetchAppointmentsSuccess,
  bookAppointmentRequest,
  bookAppointmentSuccess,
  updateAppointmentStatusRequest,
  updateAppointmentStatusSuccess,
  appointmentFailure,
  clearAppointmentMessages,
} = appointmentSlice.actions;

export default appointmentSlice.reducer;
