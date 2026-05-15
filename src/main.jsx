import React from "react"
import ReactDOM from "react-dom/client"

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import "./index.css"

import App from "./App"

import AdminLogin from "./admin/pages/AdminLogin"

import Dashboard from "./admin/pages/Dashboard"

import ProtectedRoute from "./admin/components/ProtectedRoute"

ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        {/* Portfolio */}
        <Route path="/*" element={<App />} />

        {/* Admin Login */}
        <Route
          path="/admin"
          element={<AdminLogin />}
        />

        {/* Protected Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  </React.StrictMode>

)