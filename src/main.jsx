import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { Auth0Provider } from '@auth0/auth0-react';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Auth0Provider
      domain="dev-guytwwvdir6b64qc.us.auth0.com"        // <--- Paste Domain from Dashboard
      clientId="byBgAB5ZU74252HbteW6EnIIyZNwjmvE"   // <--- Paste Client ID from Dashboard
      authorizationParams={{
        redirect_uri: window.location.origin
      }}
    >
      <App />
    </Auth0Provider>
  </React.StrictMode>,
);
