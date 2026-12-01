import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  articles: [],
  total: 0,
  currentArticle: null,
  loading: false,
  error: null,
  successMessage: null,
};

const articleSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {
    fetchArticlesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchArticlesSuccess: (state, action) => {
      state.loading = false;
      const payload = action.payload;
      let list = [];
      if (Array.isArray(payload)) {
        list = payload;
      } else if (payload && Array.isArray(payload.data)) {
        list = payload.data;
      } else if (payload && Array.isArray(payload.articles)) {
        list = payload.articles;
      } else if (payload && Array.isArray(payload.message)) {
        list = payload.message;
      }
      state.articles = list;
      state.total = payload?.meta?.total || list.length;
    },
    fetchArticleDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchArticleDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentArticle = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    createArticleRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    createArticleSuccess: (state, action) => {
      state.loading = false;
      const item = action.payload?.data !== undefined ? action.payload.data : action.payload;
      state.articles.push(item);
      state.successMessage = 'Article published successfully!';
    },
    articleFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearArticleMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchArticlesRequest,
  fetchArticlesSuccess,
  fetchArticleDetailRequest,
  fetchArticleDetailSuccess,
  createArticleRequest,
  createArticleSuccess,
  articleFailure,
  clearArticleMessages,
} = articleSlice.actions;

export default articleSlice.reducer;
