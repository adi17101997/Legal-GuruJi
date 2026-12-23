import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  documents: [],
  loading: false,
  uploading: false,
  error: null,
  successMessage: null,
};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    fetchDocumentsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDocumentsSuccess: (state, action) => {
      state.loading = false;
      state.documents = Array.isArray(action.payload) ? action.payload : [];
    },
    uploadDocumentRequest: (state) => {
      state.uploading = true;
      state.error = null;
      state.successMessage = null;
    },
    uploadDocumentSuccess: (state, action) => {
      state.uploading = false;
      state.documents.unshift(action.payload);
      state.successMessage = 'Document uploaded securely!';
    },
    deleteDocumentRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteDocumentSuccess: (state, action) => {
      state.loading = false;
      state.documents = state.documents.filter(d => d.id !== action.payload);
      state.successMessage = 'Document deleted successfully!';
    },
    documentFailure: (state, action) => {
      state.loading = false;
      state.uploading = false;
      state.error = action.payload;
    },
    clearDocumentMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchDocumentsRequest,
  fetchDocumentsSuccess,
  uploadDocumentRequest,
  uploadDocumentSuccess,
  deleteDocumentRequest,
  deleteDocumentSuccess,
  documentFailure,
  clearDocumentMessages,
} = documentSlice.actions;

export default documentSlice.reducer;
