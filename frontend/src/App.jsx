import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMeRequest } from './store/slices/authSlice';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  const dispatch = useDispatch();
  const token = localStorage.getItem('lg_token');

  useEffect(() => {
    if (token) {
      dispatch(fetchMeRequest());
    }
  }, [dispatch, token]);

  return (
    <ThemeProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  );
}

export default App;
