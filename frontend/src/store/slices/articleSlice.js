import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  articles: [],
  total: 0,
  meta: null,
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
      state.meta = payload?.meta || null;
      state.total = payload?.meta?.total ?? payload?.total ?? list.length;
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
      state.articles.unshift(item);
      state.successMessage = 'Syllabus module published successfully!';
    },
    updateArticleRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateArticleSuccess: (state, action) => {
      state.loading = false;
      const item = action.payload?.data !== undefined ? action.payload.data : action.payload;
      state.articles = state.articles.map((a) => (a.id === item.id ? item : a));
      state.successMessage = 'Syllabus module updated successfully!';
    },
    deleteArticleRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    deleteArticleSuccess: (state, action) => {
      state.loading = false;
      const deletedId = action.payload;
      state.articles = state.articles.filter((a) => a.id !== deletedId);
      state.successMessage = 'Syllabus module deleted successfully!';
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
  updateArticleRequest,
  updateArticleSuccess,
  deleteArticleRequest,
  deleteArticleSuccess,
  articleFailure,
  clearArticleMessages,
} = articleSlice.actions;

export default articleSlice.reducer;
