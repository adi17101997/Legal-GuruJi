import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMeRequest } from './store/slices/authSlice';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import FloatingLegalChatbot from './components/common/FloatingLegalChatbot';
import AppRoutes from './routes/AppRoutes';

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
          <AppRoutes />
          <FloatingLegalChatbot />
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
