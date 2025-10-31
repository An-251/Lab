// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './SCSS/main.scss';
import { store } from './store/store';
import { Provider } from 'react-redux';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { GoogleOAuthProvider } from '@react-oauth/google'; // <-- 1. THÊM IMPORT

// 2. THÊM CLIENT ID (NHỚ THAY BẰNG KEY CỦA BẠN)
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com"; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. THÊM PROVIDER NÀY BỌC BÊN NGOÀI */}
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}> 
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>
    </GoogleOAuthProvider>
  </React.StrictMode>
)