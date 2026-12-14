import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  total: 0,
  meta: null,
  selectedCategory: null,
  loading: false,
  error: null,
  successMessage: null,
};

const legalCategorySlice = createSlice({
  name: 'legalCategory',
  initialState,
  reducers: {
    fetchCategoriesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCategoriesSuccess: (state, action) => {
      state.loading = false;
      const payload = action.payload;
      let list = [];
      if (Array.isArray(payload)) {
        list = payload;
      } else if (payload && Array.isArray(payload.data)) {
        list = payload.data;
      } else if (payload && Array.isArray(payload.categories)) {
        list = payload.categories;
      } else if (payload && Array.isArray(payload.message)) {
        list = payload.message;
      }
      state.categories = list;
      state.meta = payload?.meta || null;
      state.total = payload?.meta?.total ?? payload?.total ?? list.length;
    },
    fetchCategoryDetailRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCategoryDetailSuccess: (state, action) => {
      state.loading = false;
      state.selectedCategory = action.payload?.data !== undefined ? action.payload.data : action.payload;
    },
    createCategoryRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    createCategorySuccess: (state, action) => {
      state.loading = false;
      const item = action.payload?.data !== undefined ? action.payload.data : action.payload;
      state.categories.push(item);
      state.successMessage = 'Category created successfully!';
    },
    updateCategoryRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    updateCategorySuccess: (state, action) => {
      state.loading = false;
      const item = action.payload?.data !== undefined ? action.payload.data : action.payload;
      const index = state.categories.findIndex((c) => c.id === item.id);
      if (index !== -1) {
        state.categories[index] = item;
      }
      state.successMessage = 'Category updated successfully!';
    },
    categoryFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearCategoryMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoryDetailRequest,
  fetchCategoryDetailSuccess,
  createCategoryRequest,
  createCategorySuccess,
  updateCategoryRequest,
  updateCategorySuccess,
  categoryFailure,
  clearCategoryMessages,
} = legalCategorySlice.actions;

export default legalCategorySlice.reducer;
