import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { LoginPage } from "./pages/auth/LoginPage"
import { RegisterPage } from "./pages/auth/RegisterPage"
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage"
import { ResetPasswordPage } from "./pages/auth/ResetPasswordPage"
import { authService } from "./services/authService"

// Componente simples para proteger rotas privadas futuramente
function PrivateRoute({ children }: { children: React.ReactNode }) {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Rota inicial provisória */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Futuras rotas protegidas (ex: /clients) entrarão aqui usando PrivateRoute */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
