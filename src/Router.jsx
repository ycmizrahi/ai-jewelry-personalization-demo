import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import CustomUploadPage from './pages/CustomUploadPage';

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/custom" element={<CustomUploadPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
