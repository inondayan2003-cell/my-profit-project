import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google'; // הייבוא הקריטי
import App from './App';
import './index.css';

const CLIENT_ID = "882126477999-8fbptrq3fnhvl5ffjipcatdv50d331tq.apps.googleusercontent.com";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* המעטפת הזו חייבת להיות סביב App */}
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);