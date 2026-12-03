import React, { useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchMeRequest } from './store/slices/authSlice';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import FloatingLegalChatbot from './components/common/FloatingLegalChatbot';
import AppRoutes from './routes/AppRoutes';

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, search]);

  return null;
}

function App() {
  const dispatch = useDispatch();
  const token = sessionStorage.getItem('lg_token');

  useEffect(() => {
    // Ensure old localStorage tokens do not auto-login new tabs
    localStorage.removeItem('lg_token');
    localStorage.removeItem('lg_user');
    if (token) {
      dispatch(fetchMeRequest());
    }
  }, [dispatch, token]);

  return (
    <ThemeProvider>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <AppRoutes />
          <FloatingLegalChatbot />
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
