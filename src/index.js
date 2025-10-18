import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './hoc-http-crud/App'; // point to HOC folder App
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
