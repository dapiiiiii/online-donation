import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { DonationProvider } from './context/DonationContext';
import 'bootstrap/dist/css/bootstrap.min.css';


const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <DonationProvider>
        <App />
      </DonationProvider>
    </ThemeProvider>
  </React.StrictMode>
);