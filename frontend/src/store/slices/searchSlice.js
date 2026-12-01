import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  query: '',
  results: {
    laws: [],
    sections: [],
    articles: [],
    categories: [],
  },
  total: 0,
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    globalSearchRequest: (state, action) => {
      state.loading = true;
      state.error = null;
      state.query = action.payload.q || '';
    },
    globalSearchSuccess: (state, action) => {
      state.loading = false;
      state.results = action.payload.results || { laws: [], sections: [], articles: [], categories: [] };
      state.total = action.payload.total || 0;
    },
    globalSearchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearSearchResults: (state) => {
      state.query = '';
      state.results = { laws: [], sections: [], articles: [], categories: [] };
      state.total = 0;
      state.error = null;
    },
  },
});

export const {
  globalSearchRequest,
  globalSearchSuccess,
  globalSearchFailure,
  clearSearchResults,
} = searchSlice.actions;

export default searchSlice.reducer;
