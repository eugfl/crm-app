import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

import { authService } from "@/services/authService"
import type { LoginFormData, RegisterFormData, ForgotPasswordFormData, ResetPasswordFormData } from "@/types/forms"

export function useLogin() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginFormData) =>
      authService.login(data.username, data.password),
    onSuccess: (token) => {
      localStorage.setItem("access_token", token.access_token)
      toast.success("Bem-vindo!")
      navigate("/clients")
    },
    onError: () => {
      toast.error("Usuário ou senha inválidos")
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: RegisterFormData) =>
      authService.register(data.username, data.email, data.password),
    onSuccess: () => {
      toast.success("Conta criada com sucesso!")
      navigate("/login")
    },
    onError: (error: any) => {
      const message = error.response?.data?.detail || "Erro ao criar conta"
      toast.error(message)
    },
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordFormData) =>
      authService.forgotPassword(data.email),
    onSuccess: () => {
      toast.success("Se o e-mail existir, você receberá um link em breve")
    },
    onError: () => {
      toast.success("Se o e-mail existir, você receberá um link em breve")
    },
  })
}

export function useResetPassword() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: { token: string; new_password: string }) =>
      authService.resetPassword(data.token, data.new_password),
    onSuccess: () => {
      toast.success("Senha redefinida! Faça o login.")
      navigate("/login")
    },
    onError: () => {
      toast.error("Link inválido ou expirado. Solicite um novo.")
    },
  })
}