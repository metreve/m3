import { Routes, Route, Navigate } from "react-router-dom"
import LogIn from "./Pages/LogIn"
import SignUp from "./Pages/SignUp"
import MainPage from "./Pages/MainPage"
import { getSession } from "./auth"
import ProtectedRoute from "./assets/components/atoms/ProtectedRoute"
import GuestRoute from "./assets/components/atoms/GuestRoute"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={getSession() ? "/main" : "/login"} replace />} />
      <Route path="/login" element={<GuestRoute><LogIn /></GuestRoute>} />
      <Route path="/signup" element={<GuestRoute><SignUp /></GuestRoute>} />
      <Route path="/main" element={<ProtectedRoute><MainPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App