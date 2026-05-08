import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useLogin } from "@/hooks/useAuth"
import { loginSchema, type LoginFormData } from "@/types/forms"
import { LoginView } from "./LoginView"

export function LoginPage() {
  const login = useLogin()

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  })

  function onSubmit(data: LoginFormData) {
    login.mutate(data)
  }

  return (
    <LoginView
      form={form}
      onSubmit={onSubmit}
      isLoading={login.isPending}
    />
  )
}