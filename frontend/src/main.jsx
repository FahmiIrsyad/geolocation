import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { LocationsProvider } from "./context/LocationsContext.jsx";
import "./styles/index.css";
import "leaflet/dist/leaflet.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <LocationsProvider>
          <App />
        </LocationsProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
